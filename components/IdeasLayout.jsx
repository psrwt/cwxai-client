// components/IdeasLayout.js
import React from 'react';
import Sidebar from './Sidebar';

const IdeasLayout = ({ children, selectedVenture, ventures, finalReportGenerated, onClearSelectedVenture, onCreateNewVenture }) => {
    return (
        <div className="flex flex-col h-screen"> {/* Added h-screen to fill the viewport */}
            <div className="flex flex-1">
                <Sidebar
                    selectedVenture={selectedVenture}
                    ventures={ventures}
                    finalReportGenerated={finalReportGenerated}
                    onClearSelectedVenture={onClearSelectedVenture}
                    onCreateNewVenture={onCreateNewVenture}
                />
                <main className="flex-1 md:px-4 pt-4 md:pt-0 md:ml-70 mt-10 md:mt-0">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default IdeasLayout;