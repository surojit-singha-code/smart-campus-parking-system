import React from 'react';
import { C } from '../../theme';
import TopNavbar from './TopNavbar';
import AdminSidebar from './AdminSidebar';

const PageWrapper = ({ sidebar, children, navTitle }) => (
    <div style={{ display: "flex", minHeight: "100vh", background: C.bg }}>
        {sidebar}
        <div style={{ marginLeft: sidebar ? (sidebar.type === AdminSidebar ? 272 : 256) : 0, flex: 1 }}>
            <TopNavbar title={navTitle} />
            <div style={{ padding: 24 }}>{children}</div>
        </div>
    </div>
);

export default PageWrapper;
