const Layout = ({children}) => {
    return (
        <div className="flex flex-col items-center mt-[72px] min-h-[calc(100vh-72px)] px-4 md:px-0 py-6">
            {children}
        </div>
    )
}
export default Layout