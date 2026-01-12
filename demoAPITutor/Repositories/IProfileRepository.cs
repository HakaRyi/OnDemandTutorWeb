using demoAPITutor.Models;

namespace demoAPITutor.Repositories
{
    public interface IProfileRepository : IRepository<TutorProfile>
    {
        Task<TutorProfile> GetByTutorIdAsync(int userID);
    }

}
