using demoAPITutor.Data;
using demoAPITutor.Enums;
using demoAPITutor.Models;
using Microsoft.EntityFrameworkCore;

namespace demoAPITutor.Repositories
{
    public class UserRepository : IUserRepository
    {
        public readonly ApplicationDbContext _context;

        public UserRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task AddAsync(User user)
        {
            await _context.Users.AddAsync(user);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var subject = await _context.Subjects.FindAsync(id);
            if (subject != null)
            {
                _context.Subjects.Remove(subject);
                await _context.SaveChangesAsync();
            }
        }

        public async Task<IEnumerable<User>> GetAllAsync()
        {
            return await _context.Users
                .Include(u => u.TutorProfile)
                .ThenInclude(tp => tp.Grade)
                .ToListAsync();

        }
        public async Task<List<User>> GetAllActiveTutorsAsync()
        {
            return await _context.Users
                .Include(u => u.TutorProfile)
                .ThenInclude(tp => tp.Grade)
                .Where(u => u.Role == UserRole.Tutor && u.IsActive)
                .ToListAsync();

        }

        public async Task<IEnumerable<User>> GetAllStudentsAsync()
        {
            return await _context.Users
                                .Include(u => u.TutorProfile)
                                .ThenInclude(tp => tp.Grade)

                                .Where(u => u.Role == UserRole.Student && u.IsActive)     

                                .ToListAsync();
        }

        public async Task<IEnumerable<User>> GetAllTutorsAsync()
        {
            return await _context.Users
                                 .Where(u => u.Role == UserRole.Tutor)
                                 .ToListAsync();
        }

        public async Task<List<User>> GetAllUserByNameAsync(string username)
        {
            return await _context.Users
                            .Include(u => u.TutorProfile)
                            .ThenInclude(tp => tp.Grade)
                            .Where(u => u.Fullname.Contains(username))
                            .ToListAsync();
        }

        public async Task<User> GetByEmailAsync(string email)
        {
            return await _context.Users
                .Include(u => u.TutorProfile)
                .ThenInclude(tp => tp.Grade)
                .FirstOrDefaultAsync(u => u.Email == email);
        }

        public async Task<User> GetByIdAsync(int id)
        {
            return await _context.Users
                .Include(u => u.TutorProfile)
                .ThenInclude(tp => tp.Grade)
                .FirstOrDefaultAsync(u => u.Id == id);
        }

        public async Task<User> GetByUsernameAsync(string username)
        {
            return await _context.Users
                .Include(u => u.TutorProfile)
                .ThenInclude(tp => tp.Grade)
                .FirstOrDefaultAsync(u => u.Username.Contains(username));

        }

        public async Task<bool> IsEmailExistAsync(string email)
        {
            return await _context.Users.AnyAsync(u => u.Email == email);
        }

        public async Task<bool> IsUsernameExistAsync(string username)
        {
            return await _context.Users.AnyAsync(u => u.Username == username);
        }

        public async Task UpdateAsync(User entity)
        {
            _context.Users.Update(entity);
            await _context.SaveChangesAsync();
        }

       
    }
}
