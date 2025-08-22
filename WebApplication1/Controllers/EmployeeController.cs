
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Diagnostics.Metrics;
using WebApplication1.Data;
using WebApplication1.Models;

namespace WebApplication1.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EmployeesController : ControllerBase
{
	private readonly EmployeeDbContext _context;

	public EmployeesController(EmployeeDbContext context)  
	{
		_context = context;
	}

	[HttpGet]
	public async Task<ActionResult<IEnumerable<Employee>>> GetEmployees()
	{
		return await _context.Employees.ToListAsync();
	}

	[HttpPost]
	public async Task<ActionResult<Employee>> PostEmployee(Employee employee)
	{
		try
		{
			_context.Employees.Add(employee);
			await _context.SaveChangesAsync();

			return CreatedAtAction(nameof(GetEmployee), new { id = employee.Id }, employee);
		}
		catch (Exception ex)
		{
			Console.WriteLine("❌ Save error: " + ex.Message);
			Console.WriteLine("🔍 Inner Exception: " + ex.InnerException?.Message);
			return StatusCode(500, "Server error: " + ex.InnerException?.Message ?? ex.Message);
		}
	}


	[HttpGet("{id}")]
	public async Task<ActionResult<Employee>> GetEmployee(int id)
	{
		var employee= await _context.Employees.FindAsync(id);
		if (employee == null) { 
			return NotFound();
		}
		return employee;
	}

	[HttpPut("{id}")]
	public async Task<IActionResult> UpdateEmployee(string id, [FromBody] Employee updatedEmployee)
	{
		if (id != updatedEmployee.EmployeeId)
			return BadRequest("ID mismatch");

		var employee = await _context.Employees.FindAsync(id);
		if (employee == null)
			return NotFound();

		// Update fields
		employee.EmployeeId = updatedEmployee.EmployeeId;
		employee.FullName = updatedEmployee.FullName;
		employee.JobTitle = updatedEmployee.JobTitle;
		employee.Department = updatedEmployee.Department;
		employee.BusinessUnit = updatedEmployee.BusinessUnit;
		employee.Gender = updatedEmployee.Gender;
		employee.Ethnicity = updatedEmployee.Ethnicity;
		employee.Age = updatedEmployee.Age;
		employee.HireDate = updatedEmployee.HireDate;
		employee.AnnualSalary = updatedEmployee.AnnualSalary;
		employee.Bonus = updatedEmployee.Bonus;
		employee.Country = updatedEmployee.Country;
		employee.City = updatedEmployee.City;
		employee.ExitDate = updatedEmployee.ExitDate;
		await _context.SaveChangesAsync();
		return Ok(employee);
	}
}
