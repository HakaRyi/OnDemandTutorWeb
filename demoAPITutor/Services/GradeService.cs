using AutoMapper;
using demoAPITutor.DTOs.Response;
using demoAPITutor.Repositories;

namespace demoAPITutor.Services
{
    public class GradeService
    {
        private readonly GradeRepository _repo;
        private readonly IMapper _mapper;

        public GradeService(GradeRepository repo, IMapper mapper)
        {
            _repo = repo;
            _mapper = mapper;
        }

        public async Task<List<GradeResponse>> GetAllGradetAsync()
        {
            var result = await _repo.GetAllGradeAsync();
            var response = result.Select(x => _mapper.Map<GradeResponse>(x)).ToList();
            return response;
        }
    }
}
