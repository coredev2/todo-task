import request from "supertest";
import app from "../app";
import "./setup";

const registerAndLogin = async (email: string) => {
  const res = await request(app).post("/api/auth/register").send({
    name: "Test User",
    email,
    password: "123456",
  });
  return res.body.token as string;
};

describe("Task routes", () => {
  describe("POST /api/tasks", () => {
    it("creates a task for the authenticated user", async () => {
      const token = await registerAndLogin("creator@test.com");

      const res = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({
          title: "Write tests",
          dueDate: "2026-08-01",
          priority: "High",
        });

      expect(res.status).toBe(201);
      expect(res.body.title).toBe("Write tests");
      expect(res.body.status).toBe("To Do"); // default
    });

    it("rejects task creation without a title", async () => {
      const token = await registerAndLogin("notitle@test.com");

      const res = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({ dueDate: "2026-08-01" });

      expect(res.status).toBe(400);
    });

    it("rejects task creation without auth", async () => {
      const res = await request(app)
        .post("/api/tasks")
        .send({ title: "No auth", dueDate: "2026-08-01" });

      expect(res.status).toBe(401);
    });
  });

  describe("GET /api/tasks", () => {
    it("returns only the authenticated user's tasks", async () => {
      const tokenA = await registerAndLogin("usera@test.com");
      const tokenB = await registerAndLogin("userb@test.com");

      await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${tokenA}`)
        .send({ title: "Task A", dueDate: "2026-08-01" });

      await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${tokenB}`)
        .send({ title: "Task B", dueDate: "2026-08-01" });

      const resA = await request(app)
        .get("/api/tasks")
        .set("Authorization", `Bearer ${tokenA}`);
        console.log(resA.status);
        console.log(resA.body);

      expect(resA.status).toBe(200);
      expect(resA.body.tasks).toHaveLength(1);
      expect(resA.body.tasks[0].title).toBe("Task A");
    });

    it("filters tasks by status", async () => {
      const token = await registerAndLogin("filteruser@test.com");

      await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({ title: "Todo task", dueDate: "2026-08-01", status: "To Do" });

      await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({ title: "Done task", dueDate: "2026-08-01", status: "Done" });

      const res = await request(app)
        .get("/api/tasks?status=Done")
        .set("Authorization", `Bearer ${token}`);

      expect(res.body.tasks).toHaveLength(1);
      expect(res.body.tasks[0].status).toBe("Done");
    });

    it("searches tasks by title", async () => {
      const token = await registerAndLogin("searchuser@test.com");

      await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({ title: "Buy groceries", dueDate: "2026-08-01" });

      await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({ title: "Finish report", dueDate: "2026-08-01" });

      const res = await request(app)
        .get("/api/tasks?search=grocer")
        .set("Authorization", `Bearer ${token}`);

      expect(res.body.tasks).toHaveLength(1);
      expect(res.body.tasks[0].title).toBe("Buy groceries");
    });

    it("paginates results", async () => {
      const token = await registerAndLogin("pageuser@test.com");

      for (let i = 1; i <= 15; i++) {
        await request(app)
          .post("/api/tasks")
          .set("Authorization", `Bearer ${token}`)
          .send({ title: `Task ${i}`, dueDate: "2026-08-01" });
      }

      const res = await request(app)
        .get("/api/tasks?page=2&limit=10")
        .set("Authorization", `Bearer ${token}`);

      expect(res.body.tasks).toHaveLength(5);
      expect(res.body.pagination.total).toBe(15);
      expect(res.body.pagination.totalPages).toBe(2);
    });
  });

  describe("PATCH /api/tasks/:id", () => {
    it("updates a task owned by the user", async () => {
      const token = await registerAndLogin("updater@test.com");

      const created = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({ title: "Original", dueDate: "2026-08-01" });

      const res = await request(app)
        .patch(`/api/tasks/${created.body._id}`)
        .set("Authorization", `Bearer ${token}`)
        .send({ status: "In Progress" });

      expect(res.status).toBe(200);
      expect(res.body.status).toBe("In Progress");
    });

    it("prevents a user from updating another user's task", async () => {
      const tokenA = await registerAndLogin("ownera@test.com");
      const tokenB = await registerAndLogin("ownerb@test.com");

      const created = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${tokenA}`)
        .send({ title: "A's task", dueDate: "2026-08-01" });

      const res = await request(app)
        .patch(`/api/tasks/${created.body._id}`)
        .set("Authorization", `Bearer ${tokenB}`)
        .send({ status: "Done" });

      expect(res.status).toBe(404); // not found for user B, not 403 - avoids leaking existence
    });
  });

  describe("DELETE /api/tasks/:id", () => {
    it("deletes a task owned by the user", async () => {
      const token = await registerAndLogin("deleter@test.com");

      const created = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({ title: "To delete", dueDate: "2026-08-01" });

      const res = await request(app)
        .delete(`/api/tasks/${created.body._id}`)
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
    });

    it("prevents a user from deleting another user's task", async () => {
      const tokenA = await registerAndLogin("delownera@test.com");
      const tokenB = await registerAndLogin("delownerb@test.com");

      const created = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${tokenA}`)
        .send({ title: "A's task", dueDate: "2026-08-01" });

      const res = await request(app)
        .delete(`/api/tasks/${created.body._id}`)
        .set("Authorization", `Bearer ${tokenB}`);

      expect(res.status).toBe(404);
    });
  });
});
