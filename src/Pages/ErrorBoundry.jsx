const ErrorBoundary = ({ children }) => {   
    return (        
        <div>   
            <h2>Something went wrong while loading movies.</h2>
            <p>Please try again later.</p>
        </div>
    );
};
export default ErrorBoundary;