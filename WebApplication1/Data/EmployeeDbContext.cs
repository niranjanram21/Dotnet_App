using Microsoft.EntityFrameworkCore;
using WebApplication1.Models;

namespace WebApplication1.Data;

public class EmployeeDbContext : DbContext
{
	public EmployeeDbContext(DbContextOptions<EmployeeDbContext> options) : base(options) { }

	public DbSet<Employee> Employees { get; set; }

	protected override void OnModelCreating(ModelBuilder modelBuilder)
	{
		modelBuilder.Entity<Employee>()
				.Property(e => e.AnnualSalary)
				.HasPrecision(18, 2);
	}
}
