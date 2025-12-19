import { useState } from 'react';
import PropTypes from 'prop-types';
import { SidebarContext } from './SidebarContextDefinition';

export const SidebarProvider = ({ children }) => {
    const [isExpanded, setIsExpanded] = useState(true);

    return (
        <SidebarContext.Provider value={{ isExpanded, setIsExpanded }}>
            {children}
        </SidebarContext.Provider>
    );
};

SidebarProvider.propTypes = {
    children: PropTypes.node.isRequired
};
