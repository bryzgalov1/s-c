import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

type TProps = {
	fallback: ReactNode;
	resetKey: string;
	children: ReactNode;
};

type TState = {
	hasError: boolean;
};

class ErrorBoundary extends Component<TProps, TState> {
	state: TState = {
		hasError: false,
	};

	static getDerivedStateFromError(): TState {
		return { hasError: true };
	}

	componentDidCatch(error: Error, info: ErrorInfo): void {
		console.error('ErrorBoundary caught an error:', error, info.componentStack);
	}

	componentDidUpdate(prevProps: TProps): void {
		const { resetKey } = this.props;

		if (this.state.hasError && resetKey !== prevProps.resetKey) {
			this.setState({ hasError: false });
		}
	}

	render() {
		if (this.state.hasError) {
			return this.props.fallback;
		}

		return this.props.children;
	}
}

export default ErrorBoundary;
