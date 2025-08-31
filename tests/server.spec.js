import request from "supertest";
import { app } from "../index.js";

//1 GET
describe("Requerimiento 1: GET /cafes", () => {
  it("devuelve un status code 200", async () => {
    const response = await request(app).get("/cafes").send();
    expect(response.status).toBe(200);
  });
  it("tipo de dato recibido es un arreglo con por lo menos 1 objeto", async () => {
    const response = await request(app).get("/cafes");
    // Es un array
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body).toBeInstanceOf(Array);

    // Tiene al menos un elemento
    expect(response.body.length).toBeGreaterThan(0);

    // El primer elemento es un objeto
    expect(typeof response.body[0]).toBe("object");
  });
});

// 2 DELETE
describe("Requerimiento 2: DELETE /cafes/:id", () => {
  it("devuelve un 404 al intentar eliminar un café con un id que no existe", async () => {
    const { status } = await request(app)
      .delete("/cafes/9999")
      .set("Authorization", "fake-token");

    expect(status).toBe(404);
  });
});

// 3 POST

describe("Requerimiento 3: POST /cafes", () => {
  const newCafe = {
    id: 7,
    nombre: "Te",
  };

  it("agrega un nuevo café y devuelve un código 201", async () => {
    const response = await request(app).post("/cafes").send(newCafe);
    expect(response.status).toBe(201);
  });
});

// 4 PUT

describe("Requerimiento 4: Put /cafes/:id", () => {
  //   const newCafe = {
  //     id: 7,
  //     nombre: "Te",
  //   };
  it("code 400 si intentas actualizar un café enviando un id en los parámetros que sea diferente al id dentro del payload", async () => {
    const updatedCafe = { id: 7, nombre: "inventado" };
    const responsePut = await request(app).put("/cafes/3").send(updatedCafe);
    expect(responsePut.status).toBe(400);
  });
});
