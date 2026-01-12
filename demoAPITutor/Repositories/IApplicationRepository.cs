using demoAPITutor.Models;

namespace demoAPITutor.Repositories
{
    public interface IApplicationRepository
    {
              
            Task<IEnumerable<Application>> GetAllAsync();
            Task<Application?> GetByIdAsync(int id);
            Task<List<Application>> GetByUserIdAsync(int userId);
            Task AddAsync(Application application);
            Task UpdateAsync(Application application);
            Task DeleteAsync(int id);
        
    }
}
