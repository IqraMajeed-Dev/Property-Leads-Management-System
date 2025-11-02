
import React from 'react';

const CustomerDetails = ({ customer, onBack }) => {
  return (
    <div className="p-6 bg-gray-50 dark:bg-dark-background min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg border border-gray-200 dark:border-slate-700 p-6 h-40">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Client Details</h2>
            
            <div className="space-y-3">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  {customer.company}
                </h3>
              </div>
              
              <div className="flex items-center gap-4 text-blue-500 dark:text-blue-400 text-base">
                <span>{customer.contactEmail}</span>
                <span>|</span>
                <span>{customer.contactPhone}</span>
              </div>
              
              <div>
                <h4 className="text-gray-600 dark:text-gray-400 font-medium mb-1">Address</h4>
                <div className="bg-gray-50 dark:bg-slate-800 rounded-lg p-3 border border-gray-200 dark:border-slate-600">
                  <p className="text-gray-700 dark:text-gray-300 text-sm">{customer.address}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg border border-gray-200 dark:border-slate-700 p-6 h-fit">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Client Campaigns</h2>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    APAC Campaign
                  </h3>
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                    In Progress
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">01 Mar - 30 Jun 2021</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    APAC Campaign
                  </h3>
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                    In Progress
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">01 Mar - 30 Jun 2021</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    APAC Expansion
                  </h3>
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                    In Progress
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">01 Jul - 31 Dec 2021</p>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg border border-gray-200 dark:border-slate-700 p-6 h-96">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Client Contacts</h2>
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 text-sm">
                Add New
              </button>
            </div>
            <div className="grid grid-cols-12 gap-4 mb-3 pb-2 border-b border-gray-200 dark:border-slate-600">
              <div className="col-span-5">
                <span className="text-gray-600 dark:text-gray-400 font-medium text-sm">Name</span>
              </div>
              <div className="col-span-4">
                <span className="text-gray-600 dark:text-gray-400 font-medium text-sm">Email</span>
              </div>
              <div className="col-span-3">
                <span className="text-gray-600 dark:text-gray-400 font-medium text-sm">Phone</span>
              </div>
            </div>
            <div className="space-y-2 h-64 overflow-y-auto">
              {customer.contacts.map((contact, index) => (
                <div key={contact.id}>
                  <div className="grid grid-cols-12 gap-4 py-2">
                    <div className="col-span-5">
                      <span className="text-gray-900 dark:text-white font-medium text-sm">{contact.name}</span>
                    </div>
                    <div className="col-span-4">
                      <span className="text-gray-600 dark:text-gray-400 text-sm">{contact.email}</span>
                    </div>
                    <div className="col-span-3">
                      <span className="text-gray-600 dark:text-gray-400 text-sm">{contact.phone}</span>
                    </div>
                  </div>
                  
                  {index < customer.contacts.length - 1 && (
                    <hr className="border-gray-200 dark:border-slate-600" />
                  )}
                </div>
              ))}
    
              {customer.contacts.length < 8 && (
                <>
                  <div>
                    <div className="grid grid-cols-12 gap-4 py-2">
                      <div className="col-span-5">
                        <span className="text-gray-900 dark:text-white font-medium text-sm">Alex Thompson</span>
                      </div>
                      <div className="col-span-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">alex.t@email.com</span>
                      </div>
                      <div className="col-span-3">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">+1 (555) 111-2233</span>
                      </div>
                    </div>
                    <hr className="border-gray-200 dark:border-slate-600" />
                  </div>
                  
                  <div>
                    <div className="grid grid-cols-12 gap-4 py-2">
                      <div className="col-span-5">
                        <span className="text-gray-900 dark:text-white font-medium text-sm">Maria Garcia</span>
                      </div>
                      <div className="col-span-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">maria.g@email.com</span>
                      </div>
                      <div className="col-span-3">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">+1 (555) 444-5566</span>
                      </div>
                    </div>
                    <hr className="border-gray-200 dark:border-slate-600" />
                  </div>

                  <div>
                    <div className="grid grid-cols-12 gap-4 py-2">
                      <div className="col-span-5">
                        <span className="text-gray-900 dark:text-white font-medium text-sm">James Wilson</span>
                      </div>
                      <div className="col-span-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">james.w@email.com</span>
                      </div>
                      <div className="col-span-3">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">+1 (555) 777-8899</span>
                      </div>
                    </div>
                    <hr className="border-gray-200 dark:border-slate-600" />
                  </div>

                  <div>
                    <div className="grid grid-cols-12 gap-4 py-2">
                      <div className="col-span-5">
                        <span className="text-gray-900 dark:text-white font-medium text-sm">Lisa Brown</span>
                      </div>
                      <div className="col-span-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">lisa.b@email.com</span>
                      </div>
                      <div className="col-span-3">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">+1 (555) 333-4455</span>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetails;





