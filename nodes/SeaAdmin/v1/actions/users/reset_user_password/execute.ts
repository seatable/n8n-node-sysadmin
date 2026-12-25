import type { IExecuteFunctions, IDataObject, INodeExecutionData, LegacyRequestOptions } from 'n8n-workflow';

export async function reset_user_password(
	this: IExecuteFunctions,
	index: number,
): Promise<INodeExecutionData[]> {
	const credentials = await this.getCredentials('seaadminApi');
	const baseURL = credentials?.domain || 'https://cloud.seatable.io';

	const user_id = this.getNodeParameter('user_id', index) as string;

	const options: LegacyRequestOptions = {
		method: 'PUT',
		qs: {},
		body: {},
		uri: baseURL + '/api/v2.1/admin/users/' + user_id + '/reset-password/',
		json: true,
	};
	const responseData = await this.helpers.requestWithAuthentication.call(
		this,
		'seaadminApi',
		options,
	);

	return this.helpers.returnJsonArray(responseData as IDataObject[]);
}
