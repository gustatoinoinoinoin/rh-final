import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-b90c036c/health", (c) => {
  return c.json({ status: "ok" });
});

// Get all feedbacks
app.get("/make-server-b90c036c/feedbacks", async (c) => {
  try {
    const feedbacks = await kv.getByPrefix("feedback:");
    const sortedFeedbacks = feedbacks.sort((a, b) => b.timestamp - a.timestamp);
    return c.json({ feedbacks: sortedFeedbacks });
  } catch (error) {
    console.log(`Error getting feedbacks: ${error}`);
    return c.json({ error: "Failed to get feedbacks", details: String(error) }, 500);
  }
});

// Create a new feedback
app.post("/make-server-b90c036c/feedbacks", async (c) => {
  try {
    const body = await c.req.json();
    const { nome, departamento, tipo, mensagem } = body;

    if (!nome || !departamento || !tipo || !mensagem) {
      return c.json({ error: "Missing required fields: nome, departamento, tipo, mensagem" }, 400);
    }

    const feedbackId = `feedback:${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const feedback = {
      id: feedbackId,
      nome,
      departamento,
      tipo,
      mensagem,
      timestamp: Date.now(),
    };

    await kv.set(feedbackId, feedback);
    console.log(`Feedback created successfully: ${feedbackId}`);
    return c.json({ feedback, success: true });
  } catch (error) {
    console.log(`Error creating feedback: ${error}`);
    return c.json({ error: "Failed to create feedback", details: String(error) }, 500);
  }
});

// Delete a feedback
app.delete("/make-server-b90c036c/feedbacks/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(id);
    console.log(`Feedback deleted successfully: ${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.log(`Error deleting feedback: ${error}`);
    return c.json({ error: "Failed to delete feedback", details: String(error) }, 500);
  }
});

Deno.serve(app.fetch);