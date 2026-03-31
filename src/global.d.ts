// src/interfaces/global.d.ts
import type ResourceInterface from "./interfaces/Resource";

declare global {
  type Resource = ResourceInterface;
}

export {};
