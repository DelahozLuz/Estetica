using Application.DTOs;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Services;

public class AuthService : IAuthService
{
    private readonly IUserRepository _userRepository;
    private readonly ITokenService _tokenService;
    private readonly IPasswordService _passwordService;

    public AuthService(
        IUserRepository userRepository,
        ITokenService tokenService,
        IPasswordService passwordService)
    {
        _userRepository = userRepository;
        _tokenService = tokenService;
        _passwordService = passwordService;
    }

    public async Task<AuthResponse?> LoginAsync(LoginRequest request)
    {
        var user = await _userRepository.GetByEmailAsync(request.Email);
        
        if (user == null || user.IsEnableLogin != 1)
            return null;
            
        if (user.Password == null)
            return null;

        var isValid = _passwordService.VerifyPassword(request.Password, user.Password);
        
        if (!isValid)
            return null;
            
        var token = _tokenService.GenerateToken(user);
        var refreshToken = _tokenService.GenerateRefreshToken();
        
        return new AuthResponse
        {
            Token = token,
            RefreshToken = refreshToken,
            User = new UserDto
            {
                Id = (int)user.Id,
                Email = user.Email,
                Name = user.Name,
                Type = user.Type
            }
        };
    }

    public async Task<AuthResponse?> RegisterAsync(RegisterRequest request)
    {
        if (await _userRepository.EmailExistsAsync(request.Email))
            return null;
            
        var user = new User
        {
            Email = request.Email,
            Password = _passwordService.HashPassword(request.Password),
            Name = request.Name,
            Type = request.Type ?? "company",
            IsDisable = 0,
            ActiveStatus = 1
        };
        
        var createdUser = await _userRepository.CreateAsync(user);
        
        var token = _tokenService.GenerateToken(createdUser);
        var refreshToken = _tokenService.GenerateRefreshToken();
        
        return new AuthResponse
        {
            Token = token,
            RefreshToken = refreshToken,
            User = new UserDto
            {
                Id = (int)createdUser.Id,
                Email = createdUser.Email,
                Name = createdUser.Name,
                Type = createdUser.Type
            }
        };
    }

    public async Task<UserDto?> GetCurrentUserAsync(int userId)
    {
        var user = await _userRepository.GetByIdAsync((ulong)userId);
        
        if (user == null || user.IsDisable == 1)
            return null;
            
        return new UserDto
        {
            Id = (int)user.Id,
            Email = user.Email,
            Name = user.Name,
            Type = user.Type
        };
    }
}

public interface IAuthService
{
    Task<AuthResponse?> LoginAsync(LoginRequest request);
    Task<AuthResponse?> RegisterAsync(RegisterRequest request);
    Task<UserDto?> GetCurrentUserAsync(int userId);
}