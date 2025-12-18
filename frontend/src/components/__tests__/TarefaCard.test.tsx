import { render, screen } from "@testing-library/react";
import { TarefaCard } from "@/components/TarefaCard";
import { Tarefa, PrioridadeTarefa } from "@/types";

const tarefaMock: Tarefa = {
  id: "1",
  titulo: "Tarefa Teste",
  descricao: "Descrição da tarefa",
  ordem: 0,
  prioridade: PrioridadeTarefa.Alta,
  colunaId: "col-1",
  comentarios: [],
};

jest.mock("@dnd-kit/sortable", () => ({
  useSortable: () => ({
    attributes: {},
    listeners: {},
    setNodeRef: jest.fn(),
    transform: null,
    transition: null,
    isDragging: false,
  }),
}));

describe("TarefaCard", () => {
  it("deve renderizar o título da tarefa", () => {
    render(<TarefaCard tarefa={tarefaMock} />);
    expect(screen.getByText("Tarefa Teste")).toBeInTheDocument();
  });

  it("deve renderizar a descrição da tarefa", () => {
    render(<TarefaCard tarefa={tarefaMock} />);
    expect(screen.getByText("Descrição da tarefa")).toBeInTheDocument();
  });

  it("deve exibir a prioridade correta", () => {
    render(<TarefaCard tarefa={tarefaMock} />);
    expect(screen.getByText("Alta")).toBeInTheDocument();
  });

  it("deve exibir o número de comentários quando existirem", () => {
    const tarefaComComentarios = {
      ...tarefaMock,
      comentarios: [
        {
          id: "1",
          texto: "Comentário 1",
          tarefaId: "1",
          usuarioId: "u1",
          nomeUsuario: "User",
          criadoEm: new Date().toISOString(),
        },
        {
          id: "2",
          texto: "Comentário 2",
          tarefaId: "1",
          usuarioId: "u1",
          nomeUsuario: "User",
          criadoEm: new Date().toISOString(),
        },
      ],
    };
    render(<TarefaCard tarefa={tarefaComComentarios} />);
    expect(screen.getByText("2")).toBeInTheDocument();
  });
});
