
// import React, { useState, useEffect } from 'react';
// import Sidebar from './components/Sidebar';
// import Header from './components/Header';
// import DashboardPage from './pages/DashboardPage';
// import PropertiesPage from './pages/PropertiesPage';
// import AddPropertyPage from './pages/AddPropertyPage';
// import PlaceholderPage from './pages/PlaceholderPage';
// import Agents from './pages/Agents';
// import AddAgent from './components/Add Agent';
// import Customers from './pages/Customers';

// import { Page } from './types';

// import './app.css';
// import img1 from './components/img1.png';
// import img2 from './components/img2.png';
// import img3 from './components/img3.png';

// const App = () => {
//   const [currentPage, setCurrentPage] = useState(Page.Dashboard);
//   const [theme, setTheme] = useState('light');
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [properties, setProperties] = useState([]);
  
//   // Initialize with 10 agents data
//   const [agents, setAgents] = useState([
//     {
//       id: 1,
//       firstName: 'John',
//       lastName: 'Smith',
//       name: 'John Smith',
//       username: 'johnsmith',
//       email: 'john.smith@example.com',
//       phoneNumber: '+1 (555) 123-4567',
//       contact: '+1 (555) 123-4567',
//       campaigns: 12,
//       status: 'Active'
//     },
//     {
//       id: 2,
//       firstName: 'Sarah',
//       lastName: 'Johnson',
//       name: 'Sarah Johnson',
//       username: 'sarahj',
//       email: 'sarah.j@example.com',
//       phoneNumber: '+1 (555) 987-6543',
//       contact: '+1 (555) 987-6543',
//       campaigns: 8,
//       status: 'Active'
//     },
//     {
//       id: 3,
//       firstName: 'Michael',
//       lastName: 'Williams',
//       name: 'Michael Williams',
//       username: 'mikew',
//       email: 'michael.w@example.com',
//       phoneNumber: '+1 (555) 456-7890',
//       contact: '+1 (555) 456-7890',
//       campaigns: 15,
//       status: 'Active'
//     },
//     {
//       id: 4,
//       firstName: 'Emily',
//       lastName: 'Davis',
//       name: 'Emily Davis',
//       username: 'emilyd',
//       email: 'emily.davis@example.com',
//       phoneNumber: '+1 (555) 234-5678',
//       contact: '+1 (555) 234-5678',
//       campaigns: 6,
//       status: 'Active'
//     },
//     {
//       id: 5,
//       firstName: 'David',
//       lastName: 'Brown',
//       name: 'David Brown',
//       username: 'davidb',
//       email: 'david.brown@example.com',
//       phoneNumber: '+1 (555) 876-5432',
//       contact: '+1 (555) 876-5432',
//       campaigns: 20,
//       status: 'Active'
//     },
//     {
//       id: 6,
//       firstName: 'Jennifer',
//       lastName: 'Miller',
//       name: 'Jennifer Miller',
//       username: 'jenniferm',
//       email: 'jennifer.m@example.com',
//       phoneNumber: '+1 (555) 345-6789',
//       contact: '+1 (555) 345-6789',
//       campaigns: 9,
//       status: 'Active'
//     },
//     {
//       id: 7,
//       firstName: 'Christopher',
//       lastName: 'Wilson',
//       name: 'Christopher Wilson',
//       username: 'chrisw',
//       email: 'chris.wilson@example.com',
//       phoneNumber: '+1 (555) 765-4321',
//       contact: '+1 (555) 765-4321',
//       campaigns: 14,
//       status: 'Active'
//     },
//     {
//       id: 8,
//       firstName: 'Amanda',
//       lastName: 'Taylor',
//       name: 'Amanda Taylor',
//       username: 'amandat',
//       email: 'amanda.taylor@example.com',
//       phoneNumber: '+1 (555) 234-9876',
//       contact: '+1 (555) 234-9876',
//       campaigns: 11,
//       status: 'Active'
//     },
//     {
//       id: 9,
//       firstName: 'James',
//       lastName: 'Anderson',
//       name: 'James Anderson',
//       username: 'jamesa',
//       email: 'james.anderson@example.com',
//       phoneNumber: '+1 (555) 678-1234',
//       contact: '+1 (555) 678-1234',
//       campaigns: 7,
//       status: 'Active'
//     },
//     {
//       id: 10,
//       firstName: 'Jessica',
//       lastName: 'Thomas',
//       name: 'Jessica Thomas',
//       username: 'jessicat',
//       email: 'jessica.thomas@example.com',
//       phoneNumber: '+1 (555) 432-1098',
//       contact: '+1 (555) 432-1098',
//       campaigns: 18,
//       status: 'Active'
//     }
//   ]);
  
//   const [currentAgent, setCurrentAgent] = useState(null);

//   useEffect(() => {
//     document.documentElement.className = theme;
//   }, [theme]);

//   const handleAddProperty = (newProperty) => {
//     const propertyWithId = {
//       ...newProperty,
//       id: properties.length + 1,
//       imageUrl: img1 
//     };
//     setProperties([...properties, propertyWithId]);
//     setCurrentPage(Page.Properties);
//   };

//   const handleSaveAgent = (agentData, mode) => {
//     if (mode === 'add') {
//       // Add new agent
//       const newAgent = {
//         ...agentData,
//         id: Date.now(), // Use timestamp for unique ID
//         campaigns: Math.floor(Math.random() * 20) + 1,
//         status: 'Active'
//       };
//       setAgents([...agents, newAgent]);
//     } else {
//       // Update existing agent
//       setAgents(agents.map(agent => 
//         agent.id === agentData.id ? { ...agent, ...agentData } : agent
//       ));
//     }
//     setCurrentAgent(null);
//     setCurrentPage(Page.Agents);
//   };

//   const handleDeleteAgent = (agentId) => {
//     setAgents(agents.filter(agent => agent.id !== agentId));
//   };

//   const handleEditAgent = (agent) => {
//     setCurrentAgent(agent);
//     setCurrentPage(Page.AddAgent);
//   };

//   // Check if we're on Add Property page or Add Agent page to hide header/sidebar
//   const isAddPropertyPage = currentPage === 'AddProperty';
//   const isAddAgentPage = currentPage === Page.AddAgent;

//   const renderCurrentPage = () => {
//     switch (currentPage) {
//       case Page.Dashboard:
//         return <DashboardPage />;
//       case Page.Properties:
//         return (
//           <PropertiesPage 
//             properties={properties} 
//             onAddPropertyClick={() => setCurrentPage('AddProperty')}
//           />
//         );
//       case 'AddProperty':
//         return (
//           <AddPropertyPage 
//             onAddProperty={handleAddProperty}
//             onCancel={() => setCurrentPage(Page.Properties)}
//           />
//         );
//       case Page.SalesAnalytics:
//         return <PlaceholderPage title="Sales Analytics" />;
//       case Page.Agents:
//         return (
//           <Agents 
//             agents={agents}
//             setCurrentPage={setCurrentPage}
//             onEditAgent={handleEditAgent}
//             onDeleteAgent={handleDeleteAgent}
//           />
//         );
//       case Page.AddAgent:
//         return (
//           <AddAgent 
//             setCurrentPage={setCurrentPage}
//             currentAgent={currentAgent}
//             onSaveAgent={handleSaveAgent}
//           />
//         );
//       case Page.Leads:
//         return <PlaceholderPage title="Leads" />;
//       case Page.Customers:
//         return <Customers setCurrentPage={setCurrentPage} />;
//       case Page.Accounts:
//         return <PlaceholderPage title="Accounts" />;
//       default:
//         return <DashboardPage />;
//     }
//   };

//   // If we're on Add Property page or Add Agent page, render only the form without layout
//   if (isAddPropertyPage || isAddAgentPage) {
//     return (
//       <div className="App">
//         {renderCurrentPage()}
//       </div>
//     );
//   }

//   // For all other pages, render with full layout (header + sidebar)
//   return (
//     <div className="flex h-screen bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text">
//       <Sidebar
//         currentPage={currentPage}
//         setCurrentPage={setCurrentPage}
//         theme={theme}
//         setTheme={setTheme}
//         isOpen={isSidebarOpen}
//         setIsOpen={setIsSidebarOpen}
//       />
//       <div className="flex-1 flex flex-col min-w-0">
//         <Header onMenuClick={() => setIsSidebarOpen(true)} />
//         <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50 dark:bg-gray-900">
//           {renderCurrentPage()}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default App;




import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardPage from './pages/DashboardPage';
import PropertiesPage from './pages/PropertiesPage';
import AddPropertyPage from './pages/AddPropertyPage';
import PlaceholderPage from './pages/PlaceholderPage';
import Agents from './pages/Agents';
import AddAgent from './components/Add Agent';
import Customers from './pages/Customers';

import { Page } from './types';

import './app.css';
import img1 from './components/img1.png';
import img2 from './components/img2.png';
import img3 from './components/img3.png';

const App = () => {
  const [currentPage, setCurrentPage] = useState(Page.Dashboard);
  const [theme, setTheme] = useState('light');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [properties, setProperties] = useState([]);
  const [agents, setAgents] = useState([
    {
      id: 1,
      firstName: 'John',
      lastName: 'Smith',
      name: 'John Smith',
      username: 'johnsmith',
      email: 'john.smith@example.com',
      phoneNumber: '+1 (555) 123-4567',
      contact: '+1 (555) 123-4567',
      campaigns: 12,
      status: 'Active'
    },
    {
      id: 2,
      firstName: 'Sarah',
      lastName: 'Johnson',
      name: 'Sarah Johnson',
      username: 'sarahj',
      email: 'sarah.j@example.com',
      phoneNumber: '+1 (555) 987-6543',
      contact: '+1 (555) 987-6543',
      campaigns: 8,
      status: 'Active'
    },
    {
      id: 3,
      firstName: 'Michael',
      lastName: 'Williams',
      name: 'Michael Williams',
      username: 'mikew',
      email: 'michael.w@example.com',
      phoneNumber: '+1 (555) 456-7890',
      contact: '+1 (555) 456-7890',
      campaigns: 15,
      status: 'Active'
    },
    {
      id: 4,
      firstName: 'Emily',
      lastName: 'Davis',
      name: 'Emily Davis',
      username: 'emilyd',
      email: 'emily.davis@example.com',
      phoneNumber: '+1 (555) 234-5678',
      contact: '+1 (555) 234-5678',
      campaigns: 6,
      status: 'Active'
    },
    {
      id: 5,
      firstName: 'David',
      lastName: 'Brown',
      name: 'David Brown',
      username: 'davidb',
      email: 'david.brown@example.com',
      phoneNumber: '+1 (555) 876-5432',
      contact: '+1 (555) 876-5432',
      campaigns: 20,
      status: 'Active'
    },
    {
      id: 6,
      firstName: 'Jennifer',
      lastName: 'Miller',
      name: 'Jennifer Miller',
      username: 'jenniferm',
      email: 'jennifer.m@example.com',
      phoneNumber: '+1 (555) 345-6789',
      contact: '+1 (555) 345-6789',
      campaigns: 9,
      status: 'Active'
    },
    {
      id: 7,
      firstName: 'Christopher',
      lastName: 'Wilson',
      name: 'Christopher Wilson',
      username: 'chrisw',
      email: 'chris.wilson@example.com',
      phoneNumber: '+1 (555) 765-4321',
      contact: '+1 (555) 765-4321',
      campaigns: 14,
      status: 'Active'
    },
    {
      id: 8,
      firstName: 'Amanda',
      lastName: 'Taylor',
      name: 'Amanda Taylor',
      username: 'amandat',
      email: 'amanda.taylor@example.com',
      phoneNumber: '+1 (555) 234-9876',
      contact: '+1 (555) 234-9876',
      campaigns: 11,
      status: 'Active'
    },
    {
      id: 9,
      firstName: 'James',
      lastName: 'Anderson',
      name: 'James Anderson',
      username: 'jamesa',
      email: 'james.anderson@example.com',
      phoneNumber: '+1 (555) 678-1234',
      contact: '+1 (555) 678-1234',
      campaigns: 7,
      status: 'Active'
    },
    {
      id: 10,
      firstName: 'Jessica',
      lastName: 'Thomas',
      name: 'Jessica Thomas',
      username: 'jessicat',
      email: 'jessica.thomas@example.com',
      phoneNumber: '+1 (555) 432-1098',
      contact: '+1 (555) 432-1098',
      campaigns: 18,
      status: 'Active'
    }
  ]);
  
  const [currentAgent, setCurrentAgent] = useState(null);

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  const handleAddProperty = (newProperty) => {
    const propertyWithId = {
      ...newProperty,
      id: properties.length + 1,
      imageUrl: img1 
    };
    setProperties([...properties, propertyWithId]);
    setCurrentPage(Page.Properties);
  };

  const handleSaveAgent = (agentData, mode) => {
    if (mode === 'add') {
      const newAgent = {
        ...agentData,
        id: Date.now(),
        campaigns: Math.floor(Math.random() * 20) + 1,
        status: 'Active'
      };
      setAgents([...agents, newAgent]);
    } else {
      setAgents(agents.map(agent => 
        agent.id === agentData.id ? { ...agent, ...agentData } : agent
      ));
    }
    setCurrentAgent(null);
    setCurrentPage(Page.Agents);
  };

  const handleDeleteAgent = (agentId) => {
    setAgents(agents.filter(agent => agent.id !== agentId));
  };

  const handleEditAgent = (agent) => {
    setCurrentAgent(agent);
    setCurrentPage(Page.AddAgent);
  };
  const isAddPropertyPage = currentPage === 'AddProperty';
  const isAddAgentPage = currentPage === Page.AddAgent;

  const renderCurrentPage = () => {
    switch (currentPage) {
      case Page.Dashboard:
        return <DashboardPage />;
      case Page.Properties:
        return (
          <PropertiesPage 
            properties={properties} 
            onAddPropertyClick={() => setCurrentPage('AddProperty')}
          />
        );
      case 'AddProperty':
        return (
          <AddPropertyPage 
            onAddProperty={handleAddProperty}
            onCancel={() => setCurrentPage(Page.Properties)}
          />
        );
      case Page.SalesAnalytics:
        return <PlaceholderPage title="Sales Analytics" />;
      case Page.Agents:
        return (
          <Agents 
            agents={agents}
            setCurrentPage={setCurrentPage}
            onEditAgent={handleEditAgent}
            onDeleteAgent={handleDeleteAgent}
          />
        );
      case Page.AddAgent:
        return (
          <AddAgent 
            setCurrentPage={setCurrentPage}
            currentAgent={currentAgent}
            onSaveAgent={handleSaveAgent}
          />
        );
      case Page.Leads:
        return <PlaceholderPage title="Leads" />;
      case Page.Customers:
        return <Customers setCurrentPage={setCurrentPage} />;
      case Page.Accounts:
        return <PlaceholderPage title="Accounts" />;
      default:
        return <DashboardPage />;
    }
  };
  if (isAddPropertyPage || isAddAgentPage) {
    return (
      <div className="App">
        {renderCurrentPage()}
      </div>
    );
  }
  return (
    <div className="flex h-screen bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text overflow-hidden">
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        theme={theme}
        setTheme={setTheme}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50 dark:bg-gray-900">
          {renderCurrentPage()}
        </main>
      </div>
    </div>
  );
};

export default App;