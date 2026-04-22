import React, { useEffect, useState } from 'react';
import { Card, Table, Space, Button, Input, Select, Modal, message } from 'antd';
import { useSelector, useDispatch } from 'umi';
import EmployeeModal from './components/EmployeeModal';
import { Employee } from '@/services/employeeService';
import { EmployeeModelState } from '@/models/employee';

const EmployeePage: React.FC = () => {
	const dispatch = useDispatch();
	const { list } = useSelector((state: { employee: EmployeeModelState }) => state.employee);

	const [searchText, setSearchText] = useState('');
	const [filterPosition, setFilterPosition] = useState<string | undefined>(undefined);
	const [filterDepartment, setFilterDepartment] = useState<string | undefined>(undefined);
	const [modalVisible, setModalVisible] = useState(false);
	const [editingRecord, setEditingRecord] = useState<Employee | undefined>(undefined);

	useEffect(() => {
		dispatch({ type: 'employee/fetch' });
	}, [dispatch]);

	const handleDelete = (record: Employee) => {
		if (record.status !== 'Thử việc' && record.status !== 'Đã thôi việc') {
			message.error('Chỉ được xóa nhân viên trạng thái Thử việc hoặc Đã thôi việc');
			return;
		}

		Modal.confirm({
			title: 'Xác nhận xóa',
			content: `Bạn có chắc chắn muốn xóa nhân viên ${record.name}?`,
			okText: 'Xóa',
			okType: 'danger',
			cancelText: 'Hủy',
			onOk: () => {
				dispatch({
					type: 'employee/remove',
					payload: record.id,
				}).then((res: any) => {
					if (res?.success) {
						message.success('Xóa thành công');
					} else {
						message.error(res?.message || 'Xóa thất bại');
					}
				});
			},
		});
	};

	const handleAdd = () => {
		setEditingRecord(undefined);
		setModalVisible(true);
	};

	const handleEdit = (record: Employee) => {
		setEditingRecord(record);
		setModalVisible(true);
	};

	const filteredList = list.filter((item) => {
		const matchSearch =
			item.name.toLowerCase().includes(searchText.toLowerCase()) ||
			item.id.toLowerCase().includes(searchText.toLowerCase());
		const matchPosition = filterPosition ? item.position === filterPosition : true;
		const matchDepartment = filterDepartment ? item.department === filterDepartment : true;
		return matchSearch && matchPosition && matchDepartment;
	});

	const columns = [
		{ title: 'Mã NV', dataIndex: 'id', key: 'id' },
		{ title: 'Họ tên', dataIndex: 'name', key: 'name' },
		{ title: 'Chức vụ', dataIndex: 'position', key: 'position' },
		{ title: 'Phòng ban', dataIndex: 'department', key: 'department' },
		{
			title: 'Lương',
			dataIndex: 'salary',
			key: 'salary',
			sorter: (a: Employee, b: Employee) => a.salary - b.salary,
			defaultSortOrder: 'descend',
			render: (val: number) => val.toLocaleString('vi-VN'),
		},
		{ title: 'Trạng thái', dataIndex: 'status', key: 'status' },
		{
			title: 'Thao tác',
			key: 'action',
			render: (_: any, record: Employee) => (
				<Space size='middle'>
					<Button type='link' onClick={() => handleEdit(record)}>
						Sửa
					</Button>
					<Button type='link' danger onClick={() => handleDelete(record)}>
						Xóa
					</Button>
				</Space>
			),
		},
	];

	return (
		<Card>
			<Space style={{ marginBottom: 16 }} size='middle'>
				<Input.Search
					placeholder='Tìm mã, họ tên'
					allowClear
					onSearch={(value) => setSearchText(value)}
					onChange={(e) => setSearchText(e.target.value)}
					style={{ width: 250 }}
				/>
				<Select
					placeholder='Chọn chức vụ'
					allowClear
					style={{ width: 200 }}
					onChange={(value) => setFilterPosition(value)}
					options={[
						{ value: 'Giám đốc', label: 'Giám đốc' },
						{ value: 'Trưởng phòng', label: 'Trưởng phòng' },
						{ value: 'Nhân viên', label: 'Nhân viên' },
					]}
				/>
				<Select
					placeholder='Chọn phòng ban'
					allowClear
					style={{ width: 200 }}
					onChange={(value) => setFilterDepartment(value)}
					options={[
						{ value: 'Kỹ thuật', label: 'Kỹ thuật' },
						{ value: 'Nhân sự', label: 'Nhân sự' },
						{ value: 'Kinh doanh', label: 'Kinh doanh' },
					]}
				/>
				<Button type='primary' onClick={handleAdd}>
					Thêm mới
				</Button>
			</Space>
			<Table columns={columns} dataSource={filteredList} rowKey='id' />
			<EmployeeModal open={modalVisible} onCancel={() => setModalVisible(false)} record={editingRecord} />
		</Card>
	);
};

export default EmployeePage;
