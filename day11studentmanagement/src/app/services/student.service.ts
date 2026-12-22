import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private readonly students: readonly Student[] = [
    {
      id: 101,
      name: 'Aarav Sharma',
      rollNumber: 'CSE2024001',
      department: 'CSE',
      departmentFullName: 'Computer Science & Engineering',
      year: '3rd Year',
      semester: 5,
      email: 'aarav.sharma@nit-demo.edu',
      phone: '+91 98765 41001',
      cgpa: 9.1,
      imageUrl: '/images/students/101.svg',
      skills: ['TypeScript', 'Angular', 'Data Structures', 'SQL'],
      bio: 'Enjoys building accessible web applications and contributing to college coding clubs.',
    },
    {
      id: 102,
      name: 'Priya Nair',
      rollNumber: 'ECE2024014',
      department: 'ECE',
      departmentFullName: 'Electronics & Communication Engineering',
      year: '3rd Year',
      semester: 5,
      email: 'priya.nair@nit-demo.edu',
      phone: '+91 98765 41002',
      cgpa: 8.9,
      imageUrl: '/images/students/102.svg',
      skills: ['Embedded C', 'IoT', 'VLSI Basics', 'Signal Processing'],
      bio: 'Focused on low-power embedded systems, microcontroller projects, and robotics competitions.',
    },
    {
      id: 103,
      name: 'Rohan Kulkarni',
      rollNumber: 'IT2024022',
      department: 'IT',
      departmentFullName: 'Information Technology',
      year: '2nd Year',
      semester: 4,
      email: 'rohan.kulkarni@nit-demo.edu',
      phone: '+91 98765 41003',
      cgpa: 8.7,
      imageUrl: '/images/students/103.svg',
      skills: ['HTML & CSS', 'JavaScript', 'Cloud Basics', 'Git'],
      bio: 'Passionate about full-stack web development, UI design systems, and collaborative hackathons.',
    },
    {
      id: 104,
      name: 'Ananya Reddy',
      rollNumber: 'CSE2024008',
      department: 'CSE',
      departmentFullName: 'Computer Science & Engineering',
      year: '4th Year',
      semester: 7,
      email: 'ananya.reddy@nit-demo.edu',
      phone: '+91 98765 41004',
      cgpa: 9.4,
      imageUrl: '/images/students/104.svg',
      skills: ['Python', 'Machine Learning', 'Algorithms', 'Docker'],
      bio: 'Student mentor interested in applied machine learning and scalable backend engineering.',
    },
    {
      id: 105,
      name: 'Karthik Menon',
      rollNumber: 'ME2024031',
      department: 'MECH',
      departmentFullName: 'Mechanical Engineering',
      year: '3rd Year',
      semester: 6,
      email: 'karthik.menon@nit-demo.edu',
      phone: '+91 98765 41005',
      cgpa: 8.5,
      imageUrl: '/images/students/105.svg',
      skills: ['CAD Modeling', 'SolidWorks', 'Thermodynamics', '3D Printing'],
      bio: 'Active member of the SAE design team working on lightweight electric vehicle chassis concepts.',
    },
    {
      id: 106,
      name: 'Sneha Patel',
      rollNumber: 'IT2024019',
      department: 'IT',
      departmentFullName: 'Information Technology',
      year: '4th Year',
      semester: 7,
      email: 'sneha.patel@nit-demo.edu',
      phone: '+91 98765 41006',
      cgpa: 9.0,
      imageUrl: '/images/students/106.svg',
      skills: ['Angular', 'REST APIs', 'Cybersecurity', 'Testing'],
      bio: 'Leads the campus tech society web portal and enjoys automated frontend testing.',
    },
    {
      id: 107,
      name: 'Vikram Verma',
      rollNumber: 'ECE2024005',
      department: 'ECE',
      departmentFullName: 'Electronics & Communication Engineering',
      year: '2nd Year',
      semester: 4,
      email: 'vikram.verma@nit-demo.edu',
      phone: '+91 98765 41007',
      cgpa: 8.6,
      imageUrl: '/images/students/107.svg',
      skills: ['PCB Design', 'MATLAB', 'Arduino', 'Digital Circuits'],
      bio: 'Builds sensor-based smart campus prototypes and mentors first-year electronics workshops.',
    },
    {
      id: 108,
      name: 'Meera Iyer',
      rollNumber: 'EEE2024011',
      department: 'EEE',
      departmentFullName: 'Electrical & Electronics Engineering',
      year: '4th Year',
      semester: 8,
      email: 'meera.iyer@nit-demo.edu',
      phone: '+91 98765 41008',
      cgpa: 9.2,
      imageUrl: '/images/students/108.svg',
      skills: ['Power Systems', 'Renewable Energy', 'Simulink', 'PLC'],
      bio: 'Researching solar microgrid optimization and smart energy metering for academic capstone work.',
    },
  ];

  getAllStudents(): Student[] {
    return [...this.students];
  }

  getStudentsByDepartment(department: string | null): Student[] {
    if (!department || department.trim().toLowerCase() === 'all') {
      return this.getAllStudents();
    }

    const normalized = department.trim().toUpperCase();
    return this.students.filter((student) => student.department.toUpperCase() === normalized);
  }

  getStudentById(id: number): Student | undefined {
    return this.students.find((student) => student.id === id);
  }

  getDepartments(): string[] {
    return Array.from(new Set(this.students.map((student) => student.department)));
  }
}
