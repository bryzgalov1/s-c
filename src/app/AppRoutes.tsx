import { lazy, Suspense } from 'react';
import {
	Route,
	Routes,
	useLocation,
} from 'react-router-dom';

import Loading from '../components/Loading';
import ErrorBoundary from './ErrorBoundary';
import Fallback from './Fallback';
import useClipboardImage from '../hooks/useClipboardImage';

const Home = lazy(() => import('../pages/Home'));
const Demo = lazy(() => import('../pages/Demo'));
const Draw = lazy(() => import('../pages/Draw'));
const Crop = lazy(() => import('../pages/Crop'));
const NoMatch = lazy(() => import('../pages/NoMatch'));

const AppRoutes = () => {
	const location = useLocation();

	useClipboardImage();

	return (
		<ErrorBoundary
			resetKey={location.key}
			fallback={<Fallback />}
		>
			<Suspense fallback={<Loading />}>
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/demo" element={<Demo />} />
					<Route path="/draw/:srcUid" element={<Draw />} />
					<Route path="/crop/:srcUid" element={<Crop />} />
					<Route path="*" element={<NoMatch />} />
				</Routes>
			</Suspense>
		</ErrorBoundary>
	);
};

export default AppRoutes;
