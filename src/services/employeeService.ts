export interface Employee {
	id: string;
	name: string;
	position: string;
	department: string;
	salary: number;
	status: 'Thử việc' | 'Đã ký hợp đồng' | 'Nghỉ phép' | 'Đã thôi việc';
}

const STORAGE_KEY = 'employees_data';

// Dữ liệu mẫu tự động sinh nếu localStorage trống
const mockData: Employee[] = [
	{
		id: 'EMP-001',
		name: 'Nguyễn Văn A',
		position: 'Giám đốc',
		department: 'Kinh doanh',
		salary: 45000000,
		status: 'Đã ký hợp đồng',
	},
	{
		id: 'EMP-002',
		name: 'Trần Thị B',
		position: 'Trưởng phòng',
		department: 'Nhân sự',
		salary: 25000000,
		status: 'Nghỉ phép',
	},
	{
		id: 'EMP-003',
		name: 'Lê Văn C',
		position: 'Nhân viên',
		department: 'Kỹ thuật',
		salary: 12000000,
		status: 'Thử việc',
	},
	{
		id: 'EMP-004',
		name: 'Phạm Thị D',
		position: 'Nhân viên',
		department: 'Kỹ thuật',
		salary: 15000000,
		status: 'Đã ký hợp đồng',
	},
	{
		id: 'EMP-005',
		name: 'Hoàng Văn E',
		position: 'Nhân viên',
		department: 'Kinh doanh',
		salary: 10000000,
		status: 'Đã thôi việc',
	},
];

export const getEmployees = (): Employee[] => {
	const data = localStorage.getItem(STORAGE_KEY);
	if (!data) {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(mockData));
		return mockData;
	}
	return JSON.parse(data);
};

export const saveEmployee = (employee: Employee): void => {
	const employees = getEmployees();
	const index = employees.findIndex((item) => item.id === employee.id);

	if (index > -1) {
		employees[index] = employee;
	} else {
		employees.push(employee);
	}
	localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
};

export const deleteEmployee = (id: string): { success: boolean; message: string } => {
	const employees = getEmployees();
	const index = employees.findIndex((item) => item.id === id);

	if (index === -1) return { success: false, message: 'Nhân viên không tồn tại' };

	const employee = employees[index];
	if (employee.status !== 'Thử việc' && employee.status !== 'Đã thôi việc') {
		return { success: false, message: 'Chỉ được xóa nhân viên trạng thái Thử việc hoặc Đã thôi việc' };
	}

	employees.splice(index, 1);
	localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
	return { success: true, message: 'Xóa thành công' };
};
