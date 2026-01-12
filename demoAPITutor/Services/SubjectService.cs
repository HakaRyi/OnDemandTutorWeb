using AutoMapper;
using demoAPITutor.DTOs.Response;
using demoAPITutor.Repositories;

namespace demoAPITutor.Services
{
    public class SubjectService
    {
        private readonly SubjectRepository _repo;
        private readonly IMapper _mapper;
        public SubjectService(SubjectRepository repo, IMapper mapper)
        {
            _repo = repo;
            _mapper = mapper;
        }

        public async Task<List<SubjectResponse>> GetAllSubjectAsync()
        {
            var result = await _repo.GetAllSubjectAsync();
            var response = result.Select(x => _mapper.Map<SubjectResponse>(x)).ToList();
            return response;
        }
    }
}
