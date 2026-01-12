using demoAPITutor.DTOs.Request;
using demoAPITutor.DTOs.Response;
using demoAPITutor.Models;
using demoAPITutor.Repositories;

namespace demoAPITutor.Services
{
    public interface IPostService
    {
        Task CreatePost(CreatePostRequest postDto);
        Task UpdatePost(int id, UpdatePostDTO request);
        Task DeletePost(int id);
        Task<List<PostResponse>> GetAllPost();
        Task<PostResponse> GetPostById(int id);
        
        Task<int> GetUserIdFromTokenAsync();
        Task DisableStatus(int id);
        Task<List<PostResponse>> GetAllPostByRole();
        Task<List<PostResponse>> GetAllPostByToken();
        Task<List<PostResponse>> SearchPostsAsync(string searchTerm);
        Task<List<PostResponse>> SearchPostsAsync(PostSearchRequest request);



    }
}
