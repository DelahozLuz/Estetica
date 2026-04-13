using Application.DTOs;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Services;

public class UserService : IUserService
{
    private readonly IUserRepository _userRepository;

    public UserService(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    public async Task<IEnumerable<UserDto>> GetAllUsersAsync()
    {
        var users = await _userRepository.GetAllAsync();
        return users.Select(u => new UserDto
        {
            Id = (int)u.Id,
            Email = u.Email,
            Name = u.Name,
            Type = u.Type
        });
    }

    public async Task<UserDto?> GetUserByIdAsync(int id)
    {
        var user = await _userRepository.GetByIdAsync((ulong)id);
        
        if (user == null)
            return null;
            
        return new UserDto
        {
            Id = (int)user.Id,
            Email = user.Email,
            Name = user.Name,
            Type = user.Type
        };
    }

    public async Task<bool> UpdateUserAsync(int id, UpdateUserRequest request)
    {
        var user = await _userRepository.GetByIdAsync((ulong)id);
        
        if (user == null)
            return false;
            
        if (!string.IsNullOrEmpty(request.Name))
            user.Name = request.Name;
            
        if (!string.IsNullOrEmpty(request.Type))
            user.Type = request.Type;
            
        if (request.ActiveStatus.HasValue)
            user.ActiveStatus = (byte)request.ActiveStatus.Value;
            
        await _userRepository.UpdateAsync(user);
        return true;
    }

    public async Task<bool> DeleteUserAsync(int id)
    {
        return await _userRepository.DeleteAsync((ulong)id);
    }
}

public interface IUserService
{
    Task<IEnumerable<UserDto>> GetAllUsersAsync();
    Task<UserDto?> GetUserByIdAsync(int id);
    Task<bool> UpdateUserAsync(int id, UpdateUserRequest request);
    Task<bool> DeleteUserAsync(int id);
}