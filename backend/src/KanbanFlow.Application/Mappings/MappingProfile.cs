namespace KanbanFlow.Application.Mappings;

using AutoMapper;
using KanbanFlow.Application.DTOs;
using KanbanFlow.Domain.Entities;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<Usuario, UsuarioDto>();
        CreateMap<Projeto, ProjetoDto>();
        CreateMap<Coluna, ColunaDto>();
        CreateMap<Tarefa, TarefaDto>();
        CreateMap<Comentario, ComentarioDto>()
            .ForMember(dest => dest.NomeUsuario, opt => opt.MapFrom(src => src.Usuario.Nome));
    }
}
