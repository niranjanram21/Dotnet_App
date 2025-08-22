import React, { useEffect, useState } from "react";
import EditModal from "./EditModal";
import AddEmployeeModal from "./AddEmployeeModal";

function FetchEmployee() {
  const [data, setData] = useState([]);
  const [searchTerms, setSearchTerms] = useState("");
  const [editOpen, setEditOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [filterOption, setFilterOption] = useState("name");
  const [debouncedSearchTerms, setDebouncedSearchTerms] = useState("");

  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:5155/api/employees");
      const empData = await res.json();
      console.log(empData);
      setData(empData);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchTerms(searchTerms);
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [searchTerms]);

  const handleEdit = (id) => {
    setEditOpen(!editOpen);
    setSelectedEmployee(id);
  };

  const handleAddButton = (id) => {
    setAddOpen(!addOpen);
    setSelectedEmployee(id);
  };

  const filteredData = data.filter((user) => {
    return String(user[filterOption] || "")
      .toLowerCase()
      .startsWith(debouncedSearchTerms.toLowerCase());
  });

  return (
    <>
      <div className="m-4 mx-auto flex flex-row">
        <form className=" flex flex-row gap-4 items-center">
          <h2 className="font-bold text-gray-700">Filter Employees</h2>
          <div>
            <input
              type="text"
              id="search"
              value={searchTerms}
              onChange={(e) => setSearchTerms(e.target.value)}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="Filter Employees"
            />
          </div>

          <div>
            <select
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              name="filter"
              id="filter"
              value={filterOption}
              onChange={(e) => setFilterOption(e.target.value)}
            >
              <option value="fullName">Name</option>
              <option value="jobTitle">Job Title</option>
              <option value="department">Department</option>
              <option value="businessUnit">Business Unit</option>
            </select>
          </div>
        </form>

        <button className="ml-auto relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-200 dark:focus:ring-cyan-800">
          <span
            className="relative px-5 py-1.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent"
            onClick={handleAddButton}
          >
            Add Employee
          </span>
        </button>
      </div>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">
                ID
              </th>
              <th scope="col" className="px-6 py-3">
                Employee Id
              </th>
              <th scope="col" className="px-6 py-3">
                Full Name
              </th>
              <th scope="col" className="px-6 py-3">
                Job Title
              </th>
              <th scope="col" className="px-6 py-3">
                Department
              </th>
              <th scope="col" className="px-6 py-3">
                Business Unit
              </th>
              <th scope="col" className="px-6 py-3">
                Gender
              </th>
              <th scope="col" className="px-6 py-3">
                Ethnicity
              </th>
              <th scope="col" className="px-6 py-3">
                Age
              </th>
              <th scope="col" className="px-6 py-3">
                Hire Date
              </th>
              <th scope="col" className="px-6 py-3">
                Annual Salary
              </th>
              <th scope="col" className="px-6 py-3">
                Bonus
              </th>
              <th scope="col" className="px-6 py-3">
                Country
              </th>
              <th scope="col" className="px-6 py-3">
                City
              </th>
              <th scope="col" className="px-6 py-3">
                Exit Date
              </th>
              <th scope="col" className="px-6 py-3">
                <span className="sr-only">Edit</span>
              </th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((e, index) => {
              return (
                <tr
                  key={index}
                  className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                >
                  <td className="px-6 py-4">{e.id}</td>
                  <td className="px-6 py-4 font-bold">{e.employeeId}</td>
                  <td className="px-6 py-4">{e.fullName}</td>
                  <td className="px-6 py-4">{e.jobTitle}</td>
                  <td className="px-6 py-4">{e.department}</td>
                  <td className="px-6 py-4">{e.businessUnit}</td>
                  <td className="px-6 py-4">{e.gender}</td>
                  <td className="px-6 py-4">{e.ethnicity}</td>
                  <td className="px-6 py-4">{e.age}</td>
                  <td className="px-6 py-4">{e.hireDate}</td>
                  <td className="px-6 py-4">{e.annualSalary}</td>
                  <td className="px-6 py-4">{e.bonus}</td>
                  <td className="px-6 py-4">{e.country}</td>
                  <td className="px-6 py-4">{e.city}</td>
                  <td className="px-6 py-4">{e.exitDate}</td>
                  <td>
                    <button
                      className="rounded-md bg-gray-950/5 px-2.5 py-1.5 text-sm font-semibold text-gray-900 hover:bg-gray-950/10"
                      onClick={() => handleEdit(e)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {editOpen && selectedEmployee && (
          <EditModal
            fetchData={fetchData}
            employee={selectedEmployee}
            onClose={() => setEditOpen(false)}
            handleEdit={handleEdit}
          />
        )}
        {addOpen && (
          <AddEmployeeModal onClose={() => setAddOpen(false)} handleAddButton={handleAddButton} />
        )}
      </div>
    </>
  );
}

export default FetchEmployee;
