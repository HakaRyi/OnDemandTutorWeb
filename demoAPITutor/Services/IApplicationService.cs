using System.Collections.Generic;
using System.Threading.Tasks;
using demoAPITutor.DTOs.Request;
using demoAPITutor.DTOs.Response;

namespace demoAPITutor.Services
{
    public interface IApplicationService
    {
        Task<IEnumerable<ApplicationResponse>> GetAllAsync();
        Task<ApplicationResponse?> GetByIdAsync(int id);
        Task<IEnumerable<ApplicationResponse>> GetByUserIdAsync(int userId);
        Task<ApplicationResponse> CreateAsync(CreateApplicationRequest request);
        Task<bool> UpdateAsync(HandleApplicationRequest request, int id);
        Task<bool> DeleteAsync(int id);
    }
}