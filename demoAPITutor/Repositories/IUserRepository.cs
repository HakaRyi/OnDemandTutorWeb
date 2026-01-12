using demoAPITutor.Models;

namespace demoAPITutor.Repositories
{
    public interface IUserRepository : IRepository<User>
    {
        Task<User> GetByUsernameAsync(string username);
        Task<List<User>> GetAllUserByNameAsync(string username);
        Task<IEnumerable<User>> GetAllTutorsAsync();
        Task<IEnumerable<User>> GetAllStudentsAsync();
        Task<bool> IsUsernameExistAsync(string username);
        Task<bool> IsEmailExistAsync(string email);
        Task<User> GetByEmailAsync(string email);

        Task<List<User>> GetAllActiveTutorsAsync();

    }

}