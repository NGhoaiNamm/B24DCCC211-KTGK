import { Effect, Reducer } from 'umi';
import { getEmployees, saveEmployee, deleteEmployee, Employee } from '@/services/employeeService';

export interface EmployeeModelState {
	list: Employee[];
}

export interface EmployeeModelType {
	namespace: 'employee';
	state: EmployeeModelState;
	effects: {
		fetch: Effect;
		add: Effect;
		update: Effect;
		remove: Effect;
	};
	reducers: {
		updateState: Reducer<EmployeeModelState>;
	};
}

const EmployeeModel: EmployeeModelType = {
	namespace: 'employee',
	state: {
		list: [],
	},

	effects: {
		*fetch(_, { put }) {
			const data = getEmployees();
			yield put({
				type: 'updateState',
				payload: { list: data },
			});
		},
		*add({ payload }, { call, put }) {
			yield call(saveEmployee, payload);
			yield put({ type: 'fetch' });
			return { success: true }; // Bắt buộc phải có để UI gọi .then()
		},
		*update({ payload }, { call, put }) {
			yield call(saveEmployee, payload);
			yield put({ type: 'fetch' });
			return { success: true }; // Bắt buộc phải có để UI gọi .then()
		},
		*remove({ payload }, { call, put }) {
			const result = yield call(deleteEmployee, payload);
			if (result.success) {
				yield put({ type: 'fetch' });
				return { success: true };
			}
			return { success: false, message: result.message };
		},
	},

	reducers: {
		updateState(state, { payload }) {
			return { ...state, ...payload };
		},
	},
};

export default EmployeeModel;
