using demoAPITutor.DTOs.Request;
using demoAPITutor.Models;

namespace demoAPITutor.Repositories
{
    public interface IPostRepository : IRepository<Post>
    {
        Task<Post> GetByIdAsync(int id);
        Task<List<Post>> GetAllPostByStudent();
        Task<List<Post>> GetAllPostByTutor();
        Task<List<Post>> SearchPostsAsync(PostSearchRequest request, string role);
      
    }
}
