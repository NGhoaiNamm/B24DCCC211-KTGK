import React, { useEffect } from 'react';
import { Modal, Form, Input, Select, InputNumber, message } from 'antd';
import { useDispatch } from 'umi';
import { Employee } from '@/services/employeeService';

interface EmployeeModalProps {
	open: boolean;
	onCancel: () => void;
	record?: Employee;
}

const EmployeeModal: React.FC<EmployeeModalProps> = ({ open, onCancel, record }) => {
	const [form] = Form.useForm();
	const dispatch = useDispatch();

	useEffect(() => {
		if (open) {
			if (record) {
				form.setFieldsValue(record);
			} else {
				form.resetFields(); // Xóa trắng form khi bấm Thêm mới
			}
		}
	}, [open, record, form]);

	const handleOk = async () => {
		try {
			// Chờ validate thành công
			const values = await form.validateFields();

			const payload = {
				...values,
				id: record ? record.id : `EMP-${Date.now().toString().slice(-6)}`, // Auto ID ngắn gọn
			};

			// Chờ effect chạy xong
			await dispatch({
				type: record ? 'employee/update' : 'employee/add',
				payload,
			});

			message.success(record ? 'Cập nhật thành công' : 'Thêm mới thành công');
			onCancel();
		} catch (errorInfo) {
			console.log('Lỗi validate form:', errorInfo);
			// Nếu nhập sai định dạng (vd ký tự đặc biệt), form sẽ báo đỏ, không nhảy vào đây
		}
	};

	return (
		<Modal visible={open} open={open} onOk={handleOk} onCancel={onCancel} destroyOnClose>
			<Form form={form} layout='vertical'>
				<Form.Item
					name='name'
					label='Họ tên'
					rules={[
						{ required: true, message: 'Không được để trống' },
						{ max: 50, message: 'Tối đa 50 ký tự' },
						{ pattern: /^[a-zA-Z0-9\sà-ỹÀ-Ỹ]+$/, message: 'Không chứa ký tự đặc biệt' },
					]}
				>
					<Input placeholder='Nhập họ và tên' />
				</Form.Item>
				<Form.Item name='position' label='Chức vụ' rules={[{ required: true, message: 'Vui lòng chọn chức vụ' }]}>
					<Select
						placeholder='Chọn chức vụ'
						options={[
							{ value: 'Giám đốc', label: 'Giám đốc' },
							{ value: 'Trưởng phòng', label: 'Trưởng phòng' },
							{ value: 'Nhân viên', label: 'Nhân viên' },
						]}
					/>
				</Form.Item>
				<Form.Item name='department' label='Phòng ban' rules={[{ required: true, message: 'Vui lòng chọn phòng ban' }]}>
					<Select
						placeholder='Chọn phòng ban'
						options={[
							{ value: 'Kỹ thuật', label: 'Kỹ thuật' },
							{ value: 'Nhân sự', label: 'Nhân sự' },
							{ value: 'Kinh doanh', label: 'Kinh doanh' },
						]}
					/>
				</Form.Item>
				<Form.Item name='salary' label='Lương' rules={[{ required: true, message: 'Không được để trống' }]}>
					<InputNumber
						style={{ width: '100%' }}
						min={0}
						step={1000000}
						formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
						parser={(value) => value!.replace(/\$\s?|(\.*)/g, '').replace(/,/g, '') as unknown as number}
						placeholder='Nhập mức lương'
					/>
				</Form.Item>
				<Form.Item name='status' label='Trạng thái' rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}>
					<Select
						placeholder='Chọn trạng thái'
						options={[
							{ value: 'Thử việc', label: 'Thử việc' },
							{ value: 'Đã ký hợp đồng', label: 'Đã ký hợp đồng' },
							{ value: 'Nghỉ phép', label: 'Nghỉ phép' },
							{ value: 'Đã thôi việc', label: 'Đã thôi việc' },
						]}
					/>
				</Form.Item>
			</Form>
		</Modal>
	);
};

export default EmployeeModal;
