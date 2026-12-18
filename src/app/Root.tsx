import { HashRouter } from 'react-router-dom';
import { useCallback, useEffect } from 'react';
import { useSetAtom } from 'jotai';

import AppRoutes from './AppRoutes';
import useLoading from '../hooks/useLoading';
import Loading from '../components/Loading';
import { restoreDataUrlsAtom } from '../store/dataUrlsAtom';
import Toasts from '../components/Toasts';

const RestoreDataUrls = () => {
	const [, setLoadingRestoreDataUrls] = useLoading('restoreDataUrls');

	const restoreDataUrls = useSetAtom(restoreDataUrlsAtom);

	const restore = useCallback(async () => {
		setLoadingRestoreDataUrls(true);
		await restoreDataUrls();
		setLoadingRestoreDataUrls(false);
	}, [
		restoreDataUrls,
		setLoadingRestoreDataUrls,
	]);

	useEffect(() => {
		void restore();
	}, [
		restore,
	]);

	return null;
};

const RootLoading = () => {
	const [loading] = useLoading();

	return (
		<>
			{loading && (
				<Loading />
			)}
		</>
	);
};

const Root = () => {
	return (
		<>
			<HashRouter>
				<AppRoutes />
			</HashRouter>
			<RestoreDataUrls />
			<Toasts />
			<RootLoading />
		</>
	);
};

export default Root;
