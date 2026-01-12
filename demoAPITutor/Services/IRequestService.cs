using demoAPITutor.DTOs.Request;
using demoAPITutor.DTOs.Response;

namespace demoAPITutor.Services
{
    public interface IRequestService
    {
        Task CreateRequestAsync(CreateRequestDTO requestDto, int postId);
        Task DeleteRequestAsync(int id);
        Task<List<RequestResponse>> GetAllRequest();
        Task<RequestResponse> GetRequestByIdAsync(int id);
        Task<List<RequestResponse>> GetMyRequest();
        Task<List<RequestResponse>> GetRequestByPostIdAsync(int postId);
        Task HandleRequest(HandleRequestDTO dto, int id);

    }
}
