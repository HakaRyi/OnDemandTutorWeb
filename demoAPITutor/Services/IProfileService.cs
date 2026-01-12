using demoAPITutor.DTOs.Request;
using demoAPITutor.DTOs.Response;
using demoAPITutor.Models;

namespace demoAPITutor.Services
{
    public interface IProfileService
    {
        Task AddAsync(CreateProfileRequest entity, int id);
        Task DeleteAsync(int id);
        Task<IEnumerable<PRofileResponse>> GetAllAsync();
        Task<PRofileResponse> GetByIdAsync(int id);
        Task UpdateAsync(UpdateProfile profile,int id);
    }
}
