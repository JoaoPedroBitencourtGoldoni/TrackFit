import { z } from "zod";

export const workoutSchema = z.object({
  title: z.string().min(3, "O titulo deve ser no mínimo 3 caracteres"),
  durationMinutes: z
    .number("A duração é obrigatoria")
    .min(10, "A duração deve ser pelo menos 10 minutos"),
  intensity: z
    .number("A intensidade é obrigatoria")
    .min(1, "O valor mínimo da intensidade é 1")
    .max(5, "O valor máxim da intensidade é 5"),
  date: z.string().nonempty("A data é obrigatória"),
  notes: z.string().optional(),
});

export type WorkoutSchema = z.infer<typeof workoutSchema>;
