
import { SidebarProvider } from '../../context/SidebarContext';
import DashboardLayout from '../../layouts/DashboardLayout';

export default function SidebarTestPage() {
    return (
        <SidebarProvider>
            <DashboardLayout role="admin">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Collapsible Sidebar Test</h1>
                        <p className="text-gray-600 mb-8">This page demonstrates the collapsible sidebar functionality.</p>

                        <div className="space-y-6">
                            <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                                <h2 className="text-xl font-semibold text-blue-800 mb-3">How It Works</h2>
                                <ul className="space-y-2 text-blue-700">
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        <span>Click the toggle button on the sidebar to collapse/expand it</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        <span>When collapsed, menu items show only icons</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        <span>When expanded, menu items show both icons and text</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        <span>Status badges in tables will also adapt to the sidebar state</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="bg-green-50 border border-green-100 rounded-xl p-6">
                                <h2 className="text-xl font-semibold text-green-800 mb-3">Benefits</h2>
                                <ul className="space-y-2 text-green-700">
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        <span>Improved spatial efficiency in the layout</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        <span>Reduced table overflow issues</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        <span>Better utilization of screen real estate</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        <span>Enhanced user experience on smaller screens</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </DashboardLayout>
        </SidebarProvider>
    );
}