import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { workoutSchema, type WorkoutSchema } from "../schemas/workout-schema";
import type { Intensity } from "../types/intensity";
import type { Workout } from "../types/workout";

interface WorkoutFormProps {
  onAdd: (workout: Workout) => void;
}

export function WorkoutForm({ onAdd }: WorkoutFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<WorkoutSchema>({
    resolver: zodResolver(workoutSchema),
  });

  function onSubmit({
    title,
    date,
    durationMinutes,
    notes,
    intensity,
  }: WorkoutSchema): void {
    const workout: Workout = {
      id: crypto.randomUUID(),
      intensity: intensity as Intensity,
      title,
      date,
      durationMinutes,
      notes,
    };

    onAdd(workout);
    reset();
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white shadow rounded-lg p-4 flex flex-col gap-3 w-4/5 mb-5"
    >
      <label htmlFor="workout-title">Título do treino</label>
      <input
        type="text"
        id="workout-title"
        placeholder="Título do treino"
        className="border rounded p-2"
        {...register("title")}
      />
      {errors.title && <p className="text-red-500">{errors.title.message}</p>}

      <label htmlFor="workout-duration">Duração (min)</label>
      <input
        type="number"
        id="workout-duration"
        placeholder="Duração (min)"
        className="border rounded p-2"
        {...register("durationMinutes", { valueAsNumber: true })}
      />
      {errors.durationMinutes && (
        <p className="text-red-500">{errors.durationMinutes.message}</p>
      )}

      <label htmlFor="workout-intensity">Intensidade</label>
      <input
        type="number"
        id="workout-intensity"
        placeholder="Intensidade"
        className="border rounded p-2"
        {...register("intensity", { valueAsNumber: true })}
      />
      {errors.intensity && (
        <p className="text-red-500">{errors.intensity.message}</p>
      )}

      <label htmlFor="workout-date">Data de treino</label>
      <input
        type="date"
        id="workout-date"
        placeholder="Data de treino"
        className="border rounded p-2"
        {...register("date")}
      />
      {errors.date && <p className="text-red-500">{errors.date.message}</p>}

      <label htmlFor="workout-notes">Anotações (opcional)</label>
      <input
        type="text"
        id="workout-notes"
        placeholder="Anotações"
        className="border rounded p-2"
        {...register("notes")}
      />
      {errors.notes && <p className="text-red-500">{errors.notes.message}</p>}

      <button className="btn" type="submit">
        Adicionar treino
      </button>
    </form>
  );
}
