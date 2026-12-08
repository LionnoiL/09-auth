import type { Note, CreateNote, NotesResponse } from "@/types/note";
import { api } from "./api";

export const fetchNotes = async (
  search: string,
  page: number,
  tag?: string,
): Promise<NotesResponse> => {
  const { data } = await api.get<NotesResponse>("/notes", {
    params: {
      search,
      page,
      perPage: 12,
      tag: tag && tag.toLowerCase() !== "all" ? tag : undefined,
    },
  });
  return data;
};

export const fetchNoteById = async (noteId: Note["id"]): Promise<Note> => {
  const { data } = await api.get<Note>(`/notes/${noteId}`);
  return data;
};

export const createNote = async (payload: CreateNote): Promise<Note> => {
  const { data } = await api.post<Note>("/notes", payload);
  return data;
};

export const deleteNote = async (noteId: Note["id"]): Promise<Note> => {
  const { data } = await api.delete<Note>(`/notes/${noteId}`);
  return data;
};
