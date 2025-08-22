using Microsoft.EntityFrameworkCore;
using WebApplication1.Data;
using WebApplication1.Seed;

var builder = WebApplication.CreateBuilder(args);

// 👇 Replace with your actual SQL Server connection string
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

// Add services
builder.Services.AddDbContext<EmployeeDbContext>(options =>
		options.UseSqlServer(connectionString));

builder.Services.AddCors(options =>
{
	options.AddPolicy("AllowAll", builder =>
	{
		builder.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod();
	});
});

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

app.UseCors("AllowAll");

Seeder.SeedData(app.Services.CreateScope().ServiceProvider);

app.UseSwagger();
app.UseSwaggerUI();

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();
