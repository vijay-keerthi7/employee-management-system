import React, { createContext, useState, useEffect } from 'react';

export const EmployeeContext = createContext();

export const EmployeeProvider = ({ children }) => {
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem("employees");
    
    if (saved) {
      return JSON.parse(saved);
    } else {
      const initialUsers = [
        {
          id: Date.now() + 1,
          name: "Vijay Kumar",
          email: "vijay@example.com",
          gender: "Male",
          dob: "1995-08-15",
          state: "Telangana",
          isActive: true,
          image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100"
        },
        {
          id: Date.now() + 2,
          name: "Anjali Sharma",
          email: "anjali@example.com",
          gender: "Female",
          dob: "1998-05-22",
          state: "Maharashtra",
          isActive: true,
          image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100"
        }
      ];
      
      localStorage.setItem("employees", JSON.stringify(initialUsers));
      return initialUsers;
    }
  });

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  const addEmployee = (emp) => {
    setEmployees(prev => [...prev, { ...emp, id: Date.now() }]);
  };
  
  const updateEmployee = (id, updatedEmp) => {
    setEmployees(prev => prev.map(emp => 
      emp.id === id ? { ...updatedEmp } : emp
    ));
  };

  const deleteEmployee = (id) => {
    setEmployees(prev => prev.filter(emp => emp.id !== id));
  };

  return (
    <EmployeeContext.Provider value={{ employees, addEmployee, updateEmployee, deleteEmployee }}>
      {children}
    </EmployeeContext.Provider>
  );
};