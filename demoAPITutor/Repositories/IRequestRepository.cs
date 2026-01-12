using demoAPITutor.Models;

namespace demoAPITutor.Repositories
{
    public interface IRequestRepository : IRepository<Request>
    {

        Task<List<Request>> GetBySenderIdAsync(int senderId);
        Task<List<Request>> GetByPostIdAsync(int PostId);

    }
}
