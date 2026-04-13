using BCrypt.Net;

string password = "admin123";
string hash = BCrypt.Net.BCrypt.HashPassword(password, workFactor: 12);
Console.WriteLine("Password: " + password);
Console.WriteLine("Hash: " + hash);