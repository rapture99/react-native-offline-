export interface processTreeNode {
    processlabel: string;
    checked: boolean;
    expanded: boolean;
    children?: processTreeNode[];
}

export const processtreeData: processTreeNode[] = [
    {
        processlabel: '1A - Safety Management System',
        checked: false,
        expanded: false,
        children: [
            {
                processlabel: '1A.1.1 - Policy and procedures cover all activities',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '1A.1.1.1 - Safety and environment protection', checked: false, expanded: false },
                    { processlabel: '1A.1.1.2 - Security', checked: false, expanded: false },
                    { processlabel: '1A.1.1.3 - Health and welfare, including D & A', checked: false, expanded: false },
                    { processlabel: '1A.1.1.4 - Social responsibility', checked: false, expanded: false },


                ]
            },
            {
                processlabel: '1A.1.3 - Procedures in plain language and detailed',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '1A.1.3.1 - Procedures in working language of vessel', checked: false, expanded: false },
                    { processlabel: '1A.1.3.2 - Instructions are logical and identify steps', checked: false, expanded: false },

                ]
            },
            {
                processlabel: '1A.1.4 - Procedures and instructions are accessible',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '1A.1.4.3 - On board vessels', checked: false, expanded: false },


                ]
            },
            {
                processlabel: '1A.1.5 - Formal document control system',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '1A.1.5.1 - Index of numbered revisions including date', checked: false, expanded: false },
                    { processlabel: '1A.1.5.2 - Disposal of obsolete documents', checked: false, expanded: false },
                    { processlabel: '1A.1.5.3 - Management of uncontrolled documents', checked: false, expanded: false },
                ]
            },
            {
                processlabel: '1A.2.3 - Reference documents are provided',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '1A.2.3.1 - Regulatory publications and industry guidelines', checked: false, expanded: false },
                    { processlabel: '1A.2.3.2 - Maintaining up to date editions', checked: false, expanded: false },

                ]
            },
        ]
    },






    {
        processlabel: '3 - Management of Vessel Personnel',
        checked: false,
        expanded: false,
        children: [
            {
                processlabel: '3.1.3 - Procedures identify mandatory training',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '3.1.3.1.1 - Training matrix shows mandatory training', checked: false, expanded: false },
                    { processlabel: '3.1.3.1.2 - Records of training are maintained', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '3.1.4 - Formal familiarisation procedures in place',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '3.1.4.1.1 - Procedures include familiarisation with onboard HSSE requirements', checked: false, expanded: false },
                    { processlabel: '3.1.4.1.2 - Procedures include familiarisation with the company SMS', checked: false, expanded: false },
                    { processlabel: '3.1.4.1.3 - Procedures include familiarisation with vessel specific operations and equipment', checked: false, expanded: false },
                    { processlabel: '3.1.4.1.4 - Procedures include familiarisation with roles and responsibilities', checked: false, expanded: false },
                    { processlabel: '3.1.4.2 - Records of familiarisation are maintained', checked: false, expanded: false },


                ]
            },
            {
                processlabel: '3.1.5 - Handover procedures for key personnel',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '3.1.5.1 - Company defines key personnel', checked: false, expanded: false },
                    { processlabel: '3.1.5.2 - Scope and depth of handover', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '3.2.2 Company additional training',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '3.2.2.1.1 - May include the type of training', checked: false, expanded: false },
                    { processlabel: '3.2.2.1.2 - May include frequency of refresher training', checked: false, expanded: false },
                    { processlabel: '3.2.2.1.3 - May include records of training', checked: false, expanded: false },
                    { processlabel: '3.2.2.1.4 - May include a rank specific matrix', checked: false, expanded: false },



                ]
            },

        ]
    },






    {
        processlabel: '3A - Wellbeing of Vessel Personnel',
        checked: false,
        expanded: false,
        children: [
            {
                processlabel: '3A.1.1 - Vessel is appropriately manned',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '3A.1.1.1 - Manning levels are adequate', checked: false, expanded: false },
                    { processlabel: '3A.1.1.2.1 - May include Flag State and/or national requirements', checked: false, expanded: false },
                    { processlabel: '3A.1.1.2.2 - May include vessel type', checked: false, expanded: false },
                    { processlabel: '3A.1.1.2.3 - May include vessel trading pattern', checked: false, expanded: false },
                    { processlabel: '3A.1.1.2.4 - May include security requirements', checked: false, expanded: false },
                    { processlabel: '3A.1.1.2.5 - Operational requirements such as STS or operations in ice', checked: false, expanded: false },


                ]
            },
            {
                processlabel: '3A.1.3 - Work and rest hours in line with STCW/Flag requirements',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '3A.1.3.1 - Complying with STCW and relevant authority requirements', checked: false, expanded: false },
                    { processlabel: '3A.1.3.2 - Non-compliance and corrective action', checked: false, expanded: false },
                    { processlabel: '3A.1.3.3 - Provides, where required, additional manning', checked: false, expanded: false },
                    { processlabel: '3A.1.3.4 - Procedures address potential fatigue issues', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '3A.1.4 - A formal D&A policy is implemented',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '3A.1.4.1 - The policy complies with OCIMF guidelines', checked: false, expanded: false },
                    { processlabel: '3A.1.4.2 - The frequency and type of testing is defined', checked: false, expanded: false },




                ]
            },
            {
                processlabel: '3A.2.3 - Procedures ensure high standards of hygiene',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '3A.2.3.1.1 - Procedures may include hygiene in public areas', checked: false, expanded: false },
                    { processlabel: '3A.2.3.1.2 - Procedures may include requirements for documented inspections', checked: false, expanded: false },
                    { processlabel: '3A.2.3.1.3 - Procedures may include addressing of identified deficiencies', checked: false, expanded: false },




                ]
            },

        ]
    },









    {
        processlabel: '4 - Reliability and Maintenance',
        checked: false,
        expanded: false,
        children: [
            {
                processlabel: '4.1.1 - Planned maintenance system',
                checked: false,
                expanded: false,
                children: [
                    {
                        processlabel: '4.1.1.1 - Equipment/machinery included in PMS',
                        checked: false,
                        expanded: false,
                        children: [
                            { processlabel: '4.1.1.1.1 - Navigating equipment', checked: false, expanded: false },
                            { processlabel: '4.1.1.1.2 - Engine machinery', checked: false, expanded: false },
                            { processlabel: '4.1.1.1.3 - Deck machinery', checked: false, expanded: false },
                            { processlabel: '4.1.1.1.4 - Cargo handling machinery/equipment', checked: false, expanded: false },
                            { processlabel: '4.1.1.1.5 - Hull structure', checked: false, expanded: false },
                            { processlabel: '4.1.1.1.6 - Electronic equipment', checked: false, expanded: false },




                        ]

                    },
                    {
                        processlabel: '4.1.1.2 - Spare parts inventory',
                        checked: false,
                        expanded: false,

                    },
                    {
                        processlabel: '4.1.1.3 - Schedule of planned tasks / record of completed maintenance',
                        checked: false,
                        expanded: false,

                    },
                    {
                        processlabel: '4.1.1.4 - Guidance and training is provided for PMS',
                        checked: false,
                        expanded: false,

                    },



                ]
            },

            {
                processlabel: '4.1.2 - Defect reporting system',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '4.1.2.1 - Covers all onboard equipment and includes CoC', checked: false, expanded: false },
                    { processlabel: '4.1.2.2 - Correct conditions of class without delay', checked: false, expanded: false },
                    { processlabel: '4.1.2.3.1 - The defect reporting system includes the nature of defects that are covered and reported', checked: false, expanded: false },
                    { processlabel: '4.1.2.3.2 - The defect reporting system includes the recording of any equipment failures or breakdowns', checked: false, expanded: false },
                    { processlabel: '4.1.2.3.3 - The defect reporting system includes reporting defects to shore management', checked: false, expanded: false },
                    { processlabel: '4.1.2.3.4 - The defect reporting system includes tracking of defects from failure to repair', checked: false, expanded: false },


                ]
            },

            {
                processlabel: '4.1.3 - Company reviews status of fleet maintenance',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '4.1.3.1.2 - The review process includes number and nature of any outstanding maintenance tasks', checked: false, expanded: false },
                    { processlabel: '4.1.3.1.3 - The review process includes the reason for tasks being outstanding', checked: false, expanded: false },
                    { processlabel: '4.1.3.1.4 - The review process includes identification assistance/parts/technicians required', checked: false, expanded: false },
                    {
                        processlabel: '4.1.3.2 - Procedures for rescheduling maintenance by exception', checked: false, expanded: false,
                        children: [
                            { processlabel: "4.1.3.2.1 - Risk assessment / manufacturer's recommendations", checked: false, expanded: false },
                            { processlabel: "4.1.3.2.2 - Approval at an appropriate level", checked: false, expanded: false },
                            { processlabel: "4.1.3.2.3 - Completion within a specified time frame", checked: false, expanded: false },
                        ]
                    },



                ]
            },

            {
                processlabel: '4.2.1 - Validity and accuracy of statutory and/or Class certificates',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '4.2.1.1.1 - The procedure addresses Class status reports', checked: false, expanded: false, },
                    { processlabel: '4.2.1.1.2 - The procedure addresses planning for surveys', checked: false, expanded: false, },
                    { processlabel: '4.2.1.1.3 - The procedure addresses extensions', checked: false, expanded: false, },
                    { processlabel: '4.2.1.1.4 - The procedure addresses dispensations and exemptions', checked: false, expanded: false, },
                    { processlabel: '4.2.1.2 - Verification is performed both ashore and onboard', checked: false, expanded: false, },

                ]
            },
            {
                processlabel: '4.2.2 - Cargo, void and ballast spaces are inspected',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '4.2.2.1 - Frequency of inspections is determined', checked: false, expanded: false, },
                    { processlabel: '4.2.2.2 - Guidance for inspection of compartments', checked: false, expanded: false, },
                    { processlabel: '4.2.2.3 - Records are compartment specific / standard format', checked: false, expanded: false, },


                ]
            },


            {
                processlabel: '4.2.3 - Superintendents verify maintenance and defect records',
                checked: false,
                expanded: false,
                children: [
                    {
                        processlabel: '4.2.3.1 - Superintendents visit/sail on vessels to confirm maintenance', checked: false, expanded: false,
                        children: [
                            { processlabel: '4.2.3.1.1 - The procedure may include scope of visit', checked: false, expanded: false, },
                            { processlabel: '4.2.3.1.2 - The procedure may include frequency of visits', checked: false, expanded: false, },
                            { processlabel: '4.2.3.1.3 - The procedure may include the report format including photographic records', checked: false, expanded: false, },
                            { processlabel: '4.2.3.1.4 - The procedure may include records of visit', checked: false, expanded: false, },



                        ]
                    },
                    {
                        processlabel: '4.2.3.2.1 - During the visit, superintendents verify that maintenance has been carried out', checked: false, expanded: false,
                    },
                    {
                        processlabel: '4.2.3.2.2 - During the visit, superintendents observe engineering practices / management standards', checked: false, expanded: false,
                    },
                    {
                        processlabel: '4.2.3.2.3 - During the visit, superintendents verify defects have been recorded / reported', checked: false, expanded: false,
                    },



                ]
            },




        ]
    },






    {
        processlabel: '4A - Critical Equipment',
        checked: false,
        expanded: false,
        children: [
            {
                processlabel: '4A.1.1 - Critical equipment and systems are identified/listed',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '4A.1.1.1 - Sudden operational failure harm to personnel/environment/assets', checked: false, expanded: false },
                    { processlabel: '4A.1.1.2 - Risk assessments are used to identify critical equipment/systems', checked: false, expanded: false },
                    { processlabel: '4A.1.1.3.1 - May include primary and auxiliary power systems', checked: false, expanded: false },
                    { processlabel: '4A.1.1.3.2 - May include main engine, including control and monitoring system', checked: false, expanded: false },
                    { processlabel: '4A.1.1.3.3 - May include steering gear', checked: false, expanded: false },
                    { processlabel: '4A.1.1.3.4 - May include navigation systems', checked: false, expanded: false },
                    { processlabel: '4A.1.1.3.5 - May include principal life-saving and fire-fighting equipment', checked: false, expanded: false },
                    { processlabel: '4A.1.1.3.6 - May include alarms and sensors', checked: false, expanded: false },


                ]
            },

            {
                processlabel: '4A.1.2 - Procedure to manage planned maintenance of critical equipment /systems',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '4A.1.2.1 - Company informed when taken out of / returned to service', checked: false, expanded: false },
                    { processlabel: '4A.1.2.2 - Risk assessment/ snr management approval for deferral of maintenance', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '4A.1.3 - Shore management informed when critical equipment/system defective',
                checked: false,
                expanded: false,

            },
            {
                processlabel: '4A.1.4 - Testing of critical equipment and systems not in continuous use',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '4A.1.4.1 - Performed in accordance with requirements and recommendations', checked: false, expanded: false },



                ]
            },

        ]
    },





    {
        processlabel: '4B - Machinery space management',
        checked: false,
        expanded: false,
        children: [
            {
                processlabel: '4B.1.1 - Procedures to ensure effective machinery space management',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '4B.1.1.1.1 - Frequency of machinery space rounds by responsible officer', checked: false, expanded: false },
                    { processlabel: '4B.1.1.1.2 - Checks and inspectiions that must be performed', checked: false, expanded: false },
                    { processlabel: '4B.1.1.1.3 - Records that must be maintained', checked: false, expanded: false },
                    { processlabel: '4B.1.1.2.1 - Circumstances under which unmanned mode is permitted', checked: false, expanded: false },
                    { processlabel: '4B.1.1.2.2 - Circumstances under which unmanned mode is prohibited', checked: false, expanded: false },
                    { processlabel: '4B.1.1.2.3 - Maximum permitted period of continuously unmanned mode', checked: false, expanded: false },
                    { processlabel: '4B.1.1.2.4 - Checks and inspections before unmanned period', checked: false, expanded: false },
                    { processlabel: '4B.1.1.2.5 - Records that must be maintained', checked: false, expanded: false },
                    { processlabel: '4B.1.1.2.6 - Communications with the deck department before/during UMS periods', checked: false, expanded: false },
                    { processlabel: "4B.1.1.3 - Chief Engineer's standing and daily orders", checked: false, expanded: false },


                ]
            },

            {
                processlabel: '4B.1.2 - Machinery space resource management',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '4B.1.2.1 - Machinery manning levels', checked: false, expanded: false },
                    { processlabel: '4B.1.2.2 - Calling the Chief Engineer', checked: false, expanded: false },
                    { processlabel: '4B.1.2.3 - Handovers', checked: false, expanded: false },
                    { processlabel: '4B.1.2.4 - Lengthy periods with increased machinery space manning', checked: false, expanded: false },



                ]
            },

            {
                processlabel: '4B.1.3 - Pre-operational tests of manouvering/cargo machinery',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '4B.1.3.1 - Equipment that must be tested', checked: false, expanded: false },
                    { processlabel: '4B.1.3.2 - Records that must be maintained', checked: false, expanded: false },
                    { processlabel: '4B.1.3.3 - Communications with other departments during testing', checked: false, expanded: false },
                    { processlabel: '4B.1.3.4 - Testing main propulsion units before departing a berth', checked: false, expanded: false },



                ]
            },

            {
                processlabel: '4B.1.4 - Planning large scale overhaul of machinery while in service',
                checked: false,
                expanded: false,
                children: [
                    {
                        processlabel: '4B.1.4.1 - Restrictions around machinery maintenance while in service', checked: false, expanded: false,
                        children: [
                            { processlabel: '4B.1.4.1.1 - That restrict ability to move under own power', checked: false, expanded: false },
                            { processlabel: '4B.1.4.1.2 - That reduces power generation capacity', checked: false, expanded: false },
                            { processlabel: '4B.1.4.1.3 - That reduces the cargo loading/discharging capabilities', checked: false, expanded: false },



                        ]
                    },
                ]
            },


            {
                processlabel: '4B.1.5 - Contingency plans for breakdowns of manoeuvring machinery',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '4B.1.5.1 - Isolating a single unit within the main engine', checked: false, expanded: false },
                    { processlabel: '4B.1.5.2 - Immobilising the propellor shaft', checked: false, expanded: false },
                    { processlabel: '4B.1.5.3 - Operating with reduced power or manoeuvrability', checked: false, expanded: false },
                ]
            },

            {
                processlabel: '4B.1.6 - Minimum machinery that must be in operation and on standby',
                checked: false,
                expanded: false,
                children: [
                    {
                        processlabel: '4B.1.6.1 - Machinery to be considered propulsion/steering/power/thrusters', checked: false, expanded: false,
                        children: [
                            { processlabel: '4B.1.6.1.1 - During open ocean passages', checked: false, expanded: false },
                            { processlabel: '4B.1.6.1.2 - During coastal navigation', checked: false, expanded: false },
                            { processlabel: '4B.1.6.1.3 - During port entry', checked: false, expanded: false },
                            { processlabel: '4B.1.6.1.4 - During manoeuvring alongside', checked: false, expanded: false },
                            { processlabel: '4B.1.6.1.5 - During mooring operations (until all fast)', checked: false, expanded: false },



                        ]
                    },
                    {
                        processlabel: '4B.1.6.2 - Propulsion machinery notice periods', checked: false, expanded: false,
                        children: [
                            { processlabel: '4B.1.6.2.1.1 - Notice period for activation agreed with bridge for routine activation', checked: false, expanded: false },
                            { processlabel: '4B.1.6.2.1.2 - Notice period for activation agreed with bridge for emergency activation', checked: false, expanded: false },
                        ]
                    },
                ]
            },


            {
                processlabel: '4B.1.7 - Procedures are in place for machinery space alarms',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: "4B.1.7.1 - Engineer's call alarm", checked: false, expanded: false },
                    { processlabel: '4B.1.7.2 - Machinery alarm', checked: false, expanded: false },
                    { processlabel: '4B.1.7.3 - Personnel (deadman) alarm', checked: false, expanded: false },
                ]
            },

            { processlabel: '4B.2.1 - Workshop management', checked: false, expanded: false },
            { processlabel: '4B.2.2 - Spare parts storage and management', checked: false, expanded: false },
            { processlabel: '4B.2.3 - Fuel management and grade change', checked: false, expanded: false },



        ]
    },


    {
        processlabel: '5 - Navigational Safety',
        checked: false,
        expanded: false,
        children: [
            {
                processlabel: '5.1.2 - Procedures for safe navigation', checked: false, expanded: false,
                children: [
                    { processlabel: "5.1.2.1.1 - Procedures may include charts and publications management", checked: false, expanded: false },
                    { processlabel: "5.1.2.1.2 - Procedures may include berth-to-berth passage planning", checked: false, expanded: false },
                    { processlabel: "5.1.2.1.3 - Procedures may include under keel clearance requirements", checked: false, expanded: false },
                    { processlabel: "5.1.2.1.4 - Procedures may include electronic aids to navigation", checked: false, expanded: false },
                    { processlabel: "5.1.2.1.5 - Procedures may include actions upon equipment failure", checked: false, expanded: false },
                    { processlabel: "5.1.2.1.6 - Procedures may include adverse weather, restricted visibility or ice", checked: false, expanded: false },
                    { processlabel: "5.1.2.1.7 - Procedures may include supporting checklists", checked: false, expanded: false },

                ]
            },

            {
                processlabel: '5.1.3 - Bridge resource management',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '5.1.3.1.1 - Procedures may include bridge manning levels', checked: false, expanded: false },
                    { processlabel: '5.1.3.1.2 - Procedures may include calling the Master', checked: false, expanded: false },
                    { processlabel: '5.1.3.1.3 - Procedures may include handovers', checked: false, expanded: false },
                    { processlabel: '5.1.3.1.4 - Procedures may include navigating with a pilot onboard', checked: false, expanded: false },
                    { processlabel: '5.1.3.1.5 - Procedures may include navigating in heavy weather/restricted visibility/ice', checked: false, expanded: false },
                    { processlabel: '5.1.3.1.6 - Procedures may include lengthy periods with increased bridge manning', checked: false, expanded: false },
                    { processlabel: '5.1.3.1.7 - Procedures may include hazardous navigational transits', checked: false, expanded: false },
                    { processlabel: '5.1.3.1.8 - Procedures may include use of BNWAS', checked: false, expanded: false },


                ]
            },

            {
                processlabel: '5.2.2 - Navigational verification assessments',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '5.2.2.1 - Review of passage plans, charts, records & equipment', checked: false, expanded: false },
                    { processlabel: '5.2.2.2 - At intervals not exceeding 12 months', checked: false, expanded: false },
                    { processlabel: '5.2.2.3 - Report where identified corrective actions are assigned', checked: false, expanded: false },
                ]
            },

            {
                processlabel: '5.3.2 - Ship-handling training before promotion or reassignment',
                checked: false,
                expanded: false,
                children: [
                    {
                        processlabel: '5.3.2.1 - Training under supervision on board', checked: false, expanded: false,
                        children: [
                            {
                                processlabel: '5.3.2.1.1 - Manned models and/or simulator training', checked: false, expanded: false,
                            },
                            {
                                processlabel: '5.3.2.1.2 - Specialist training, ice, DP', checked: false, expanded: false,
                            },



                        ]
                    },



                ]
            },

            {
                processlabel: '5.3.3 - Navigational audits on passage by company representative',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '5.3.3.1.1 - Purpose of the audit is to confirm that bridge practices are in compliance', checked: false, expanded: false },
                    { processlabel: '5.3.3.1.2 - Purpose of the audit is to assess the skills and proficiency of the bridge team members', checked: false, expanded: false },
                    { processlabel: '5.3.3.1.3 - Purpose of the audit is to evaluate the effective functioning of the bridge team', checked: false, expanded: false },
                    { processlabel: '5.3.3.1.4 - Purpose of the audit is to promote robust navigational practices', checked: false, expanded: false },
                    { processlabel: '5.3.3.1.5 - Purpose of the audit is to identify any additional training needs', checked: false, expanded: false },
                    { processlabel: '5.3.3.1.6 - Purpose of the audit is to verify adequate supervision of Junior Officers', checked: false, expanded: false },
                    { processlabel: '5.3.3.1.7 - Purpose of the audit is to verify that accurate logs are kept', checked: false, expanded: false },
                    { processlabel: '5.3.3.2 - The audit is followed by a debrief', checked: false, expanded: false },
                    { processlabel: '5.3.3.3 - A report identifies corrective actions', checked: false, expanded: false },
                    { processlabel: '5.3.3.4 - Vessels are audited at intervals not exceeding two years', checked: false, expanded: false },


                ]
            },

            {
                processlabel: '5.4.1 - Navigational audits on passage by a suitably qualified person',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '5.4.1.1.2 - The audit may be a navigational audit by specialist contractor', checked: false, expanded: false },
                    { processlabel: '5.4.1.3 - Unannounced remote audit', checked: false, expanded: false },
                    { processlabel: '5.4.1.4 - Vessels are audited at intervals not exceeding 12 months', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '5.4.4 - Refresher bridge resource management simulator training',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '5.4.4.1 - All navigation officers at a specified frequency', checked: false, expanded: false },
                    { processlabel: '5.4.4.2 - Team composition reflects bridge teams in the fleet', checked: false, expanded: false },
                    { processlabel: '5.4.4.3 - Used to enhance the dynamics within bridge team members', checked: false, expanded: false },
                    { processlabel: '5.4.4.4 - Modules and role play to address human factors', checked: false, expanded: false },


                ]
            },

        ]
    },




    {
        processlabel: '6 - Cargo, ballast, tank cleaning and bunkering operations',
        checked: false,
        expanded: false,
        children: [
            { processlabel: '6.1.1.1 - Cargo, ballast, tank cleaning and bunkering procedures include roles and responsibilities', checked: false, expanded: false },
            { processlabel: '6.1.1.2 - Cargo, ballast, tank cleaning and bunkering procedures include planning', checked: false, expanded: false },
            { processlabel: '6.1.1.3 - Cargo, ballast, tank cleaning and bunkering procedures include cargo and ballast handling', checked: false, expanded: false },
            { processlabel: '6.1.1.4 - Cargo, ballast, tank cleaning and bunkering procedures include safe tank atmospheres', checked: false, expanded: false },
            { processlabel: '6.1.1.5 - Cargo, ballast, tank cleaning and bunkering procedures include tank cleaning', checked: false, expanded: false },
            { processlabel: '6.1.1.6 - Cargo, ballast, tank cleaning and bunkering procedures include bunkering', checked: false, expanded: false },
            { processlabel: '6.1.1.7 - Cargo, ballast, tank cleaning and bunkering procedures include record keeping', checked: false, expanded: false },
            { processlabel: '6.1.2.1 - Procedures for pre-operational tests and checks of cargo bunkering equipment are in place for line and valve setting', checked: false, expanded: false },
            { processlabel: "6.1.2.2 - Procedures for pre-operational tests and checks of cargo bunkering equipment are in place for ESD system operation", checked: false, expanded: false },
            { processlabel: '6.1.2.3 - Procedures for pre-operational tests and checks of cargo bunkering equipment are in place for cargo/bunker line pressure testing', checked: false, expanded: false },
            { processlabel: '6.1.2.4 - Procedures for pre-operational tests and checks of cargo bunkering equipment are in place for alarms and trips', checked: false, expanded: false },
            { processlabel: '6.1.2.5 - Procedures for pre-operational tests and checks of cargo bunkering equipment are in place for IGS and venting systems', checked: false, expanded: false },
            { processlabel: '6.1.2.6 - Procedures for pre-operational tests and checks of cargo bunkering equipment are in place for loading computer or calculations', checked: false, expanded: false },
            { processlabel: '6.1.2.7 - Procedures for pre-operational tests and checks of cargo bunkering equipment are in place for cargo and ballast pump tests', checked: false, expanded: false },
            { processlabel: '6.1.2.8 - Procedures for pre-operational tests and checks of cargo bunkering equipment are in place for gas monitoring equipment', checked: false, expanded: false },
            { processlabel: "6.1.2.9 - Procedures for pre-operational tests and checks of cargo bunkering equipment are in place for tank gauging equipment", checked: false, expanded: false },
            { processlabel: "6.1.2.10 - Procedures for pre-operational tests and checks of cargo bunkering equipment are in place for prevention of freezing", checked: false, expanded: false },
            {
                processlabel: "6.1.4 - Procedures for cargo specific hazards", checked: false, expanded: false,

                children: [
                    { processlabel: '6.1.4.1.1 - Aromatic hydrocarbons', checked: false, expanded: false },
                    { processlabel: '6.1.4.1.2 - Toxic cargoes', checked: false, expanded: false },
                    { processlabel: '6.1.4.1.3 - Incompatible cargoes', checked: false, expanded: false },
                    { processlabel: '6.1.4.1.4 - High vapour pressure cargoes', checked: false, expanded: false },
                    { processlabel: '6.1.4.1.5 - Cargoes containing mercaptans and/or H2S', checked: false, expanded: false },



                ]
            },

            {
                processlabel: '6.2.1 - Comprehensive plans for cargo, ballast and bunkering',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '6.2.1.1.1 - Roles and responsibilities', checked: false, expanded: false },
                    { processlabel: '6.2.1.1.2 - Stability, stress, draught and trim calculations', checked: false, expanded: false },
                    { processlabel: '6.2.1.1.3 - Free surface effect restrictions', checked: false, expanded: false },
                    { processlabel: '6.2.1.1.4 - Limitations on slack tanks', checked: false, expanded: false },
                    { processlabel: '6.2.1.1.5 - Stowage, segregation, pipeline, heating, final ullage', checked: false, expanded: false },
                    { processlabel: '6.2.1.1.6 - Ballast and bunkering operations', checked: false, expanded: false },
                    { processlabel: '6.2.1.1.7 - Tanks cleaning including crude oil washing', checked: false, expanded: false },
                    { processlabel: '6.2.1.1.8 - Gas and chemical specific operations', checked: false, expanded: false },
                    { processlabel: '6.2.1.1.9 - Initial, bulk and final loading/discharging rates', checked: false, expanded: false },
                    { processlabel: '6.2.1.1.10 - Management of tank atmospheres', checked: false, expanded: false },
                    { processlabel: '6.2.1.1.11 - Static precautions', checked: false, expanded: false },
                    { processlabel: '6.2.1.1.12 - Cold weather precautions', checked: false, expanded: false },
                    { processlabel: '6.2.1.1.13 - cargo data and hazards of particular cargoes', checked: false, expanded: false },
                    { processlabel: '6.2.1.1.14 - Ship/shore interface and communications', checked: false, expanded: false },

                ]
            },

            {
                processlabel: '6.2.2 - Comprehensive procedures for cargo transfer operations',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '6.2.2.1.1 - Pre-arrival checks', checked: false, expanded: false },
                    { processlabel: '6.2.2.1.2 - Cargo hose/arm connection', checked: false, expanded: false },
                    { processlabel: '6.2.2.1.3 - Ship/shore safety checklist', checked: false, expanded: false },
                    { processlabel: '6.2.2.1.4 - Cargo survey and sampling', checked: false, expanded: false },
                    { processlabel: '6.2.2.1.5 - Pre-operational checks /verification of line setting', checked: false, expanded: false },
                    { processlabel: '6.2.2.1.6 - Gas and chemical specific operational procedures', checked: false, expanded: false },
                    { processlabel: '6.2.2.1.7 - Starting cargo transfer / static precautions', checked: false, expanded: false },
                    {
                        processlabel: '6.2.2.1.8 - Bulk loading', checked: false, expanded: false,
                        children: [
                            { processlabel: '6.2.2.1.8.1 - Ship/shore cross checks', checked: false, expanded: false },
                            { processlabel: '6.2.2.1.8.2 - Monitoring static tanks', checked: false, expanded: false },
                            { processlabel: '6.2.2.1.8.3 - Stability trim and stress checks', checked: false, expanded: false },
                            { processlabel: '6.2.2.1.8.4 - Remote ullage gauge cross checks and verification', checked: false, expanded: false },
                            { processlabel: '6.2.2.1.8.5 - Tank pressure and atmosphere monitoring', checked: false, expanded: false },



                        ]
                    },
                    { processlabel: '6.2.2.1.9 - Topping off/stripping', checked: false, expanded: false },
                    { processlabel: '6.2.2.1.10 - Draining/blowing lines and disconnecting hoses', checked: false, expanded: false },
                    { processlabel: '6.2.2.1.11 - Cargo care in transit', checked: false, expanded: false },
                ]
            },


            {
                processlabel: '6.2.3 - Comprehensive procedures for ballast handling',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '6.2.3.1 - Ballasting and deballasting operations', checked: false, expanded: false },
                    { processlabel: '6.2.3.2 - Free surface effect restrictions', checked: false, expanded: false },
                    { processlabel: '6.2.3.3 - Ballast water exchange', checked: false, expanded: false },
                    { processlabel: '6.2.3.4 - Ballast water treatment', checked: false, expanded: false },
                    { processlabel: '6.2.3.5 - Heavy weather ballasting', checked: false, expanded: false },
                    { processlabel: '6.2.3.6 - Ballast operations in sub-zero temperatures', checked: false, expanded: false },
                    { processlabel: '6.2.3.7 - Shore line flushing', checked: false, expanded: false },
                    { processlabel: '6.2.3.8 - Ballasting for inspection and/or survey', checked: false, expanded: false },



                ]
            },

            {
                processlabel: '6.2.4 - Comprehensive tanks cleaning procedures',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '6.2.4.1 - Cargo grade change', checked: false, expanded: false },
                    { processlabel: '6.2.4.2 - Tank inspection and/or repair', checked: false, expanded: false },
                    { processlabel: '6.2.4.3 - Drydock preparation', checked: false, expanded: false },
                    { processlabel: '6.2.4.4 - Minimum MARPOL requirements', checked: false, expanded: false },
                    { processlabel: '6.2.4.5 - Planning and approval', checked: false, expanded: false },
                    { processlabel: '6.2.4.6 - Tank atmosphere control and monitoring', checked: false, expanded: false },
                    {
                        processlabel: '6.2.4.7 - Tank cleaning methods including', checked: false, expanded: false,
                        children: [
                            { processlabel: '6.2.4.7.1 - Fixed and portable equipment', checked: false, expanded: false },
                            { processlabel: '6.2.4.7.2 - Crude oil washing', checked: false, expanded: false },
                            { processlabel: '6.2.4.7.3 - Manual cleaning e.g., mopping', checked: false, expanded: false },
                            { processlabel: '6.2.4.7.4 - Steaming', checked: false, expanded: false },
                            { processlabel: '6.2.4.7.5 - Use of chemicals, acids and solvents', checked: false, expanded: false },
                            { processlabel: '6.2.4.7.6 - Hot washing', checked: false, expanded: false },



                        ]
                    },
                    { processlabel: '6.2.4.8 - Storage and handling of residues', checked: false, expanded: false },
                    { processlabel: '6.2.4.9 - Where applicable, supervision of third party contractors', checked: false, expanded: false },
                    { processlabel: '6.2.4.10 - Tank inspection and testing for quality, e.g. wall wash tests', checked: false, expanded: false },



                ]
            },


            {
                processlabel: '6.2.5 - Comprehensive bunkering procedures',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '6.2.5.1.1 - Terminal pipeline', checked: false, expanded: false },
                    { processlabel: '6.2.5.1.2 - Bunker barge alongside/at anchor', checked: false, expanded: false },
                    { processlabel: '6.2.5.1.3 - Road tankers', checked: false, expanded: false },
                    { processlabel: '6.2.5.1.4 - LNG bunkering', checked: false, expanded: false },
                    { processlabel: '6.2.5.1.5 - STS offshore bunkering', checked: false, expanded: false },
                    { processlabel: '6.2.5.1.6 - Packaged lubricants', checked: false, expanded: false },
                    { processlabel: '6.2.5.2.1 - Operation procedures address pre-arrival checks', checked: false, expanded: false },
                    { processlabel: '6.2.5.2.2 - Operation procedures address pipeline/hose connection & supervision', checked: false, expanded: false },
                    { processlabel: '6.2.5.2.3 - Operation procedures address bunker safety checklist and communications', checked: false, expanded: false },
                    { processlabel: '6.2.5.2.4 - Operation procedures address bunker tank gauging', checked: false, expanded: false },
                    { processlabel: '6.2.5.2.5 - Operation procedures address initial bulk transfer and topping off rates', checked: false, expanded: false },
                    { processlabel: '6.2.5.2.6 - Operation procedures address draining/blowing lines and disconnection of hoses', checked: false, expanded: false },
                    { processlabel: '6.2.5.2.7 - Operation procedures address bunker sample analysis', checked: false, expanded: false },
                    { processlabel: '6.2.5.2.8 - Operation procedures address monitoring for hydrocarbon gas, benzene and H2S', checked: false, expanded: false },
                    { processlabel: '6.2.5.3.1 - Specific guidance is provided for minimum stock levels', checked: false, expanded: false },
                    { processlabel: '6.2.5.3.2 - Specific guidance is provided for co-mingling of bunker supply with existing stock', checked: false, expanded: false },
                    { processlabel: '6.2.5.3.3 - Specific guidance is provided for use of new bunkers before receipt of analysis results', checked: false, expanded: false },



                ]
            },
            { processlabel: '6.3.1 - Standardised templates for cargo planning/record keeping', checked: false, expanded: false },
            {
                processlabel: '6.3.2 - Tank atmospheres maintained within defined limits',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '6.3.2.1.1 - Vessels fitted with an IGS, IGS is used appropriately at all stages of the voyage', checked: false, expanded: false },
                    { processlabel: '6.3.2.1.2 - Vessels fitted with an IGS, procedures clearly set out the actions to be taken in the event of a failure of the IGS', checked: false, expanded: false },
                    { processlabel: '6.3.2.1.3 - Vessels fitted with an IGS, procedures, based on risk assessment, are developed for the carriage of specific cargoes without the use of inert gas, where this is required due to cargo characteristics', checked: false, expanded: false },
                    { processlabel: '6.3.2.2.1 - For vessels not fitted with an IGS, flammable cargoes assessment / industry guidance', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '6.3.3 - Non-routine or specialised cargo and ballast operations',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '6.3.3.1 - STS operations', checked: false, expanded: false },
                    { processlabel: '6.3.3.2 - Bow loading operations', checked: false, expanded: false },
                    { processlabel: '6.3.3.3 - Co-mingling and/or blending', checked: false, expanded: false },
                    { processlabel: '6.3.3.4 - SPM, CBM & tandem operations including line flushing', checked: false, expanded: false },
                    { processlabel: '6.3.3.5 - Heavy weather ballast', checked: false, expanded: false },
                    { processlabel: '6.3.3.6 - Vapour return and vapour balancing', checked: false, expanded: false },
                    { processlabel: '6.3.3.7 - Heated, high viscosity and cold cargoes', checked: false, expanded: false },
                    { processlabel: '6.3.3.8 - Inhibited cargoes', checked: false, expanded: false },
                    { processlabel: '6.3.3.9 - Cargoes requiring padding or blanketing', checked: false, expanded: false },
                    { processlabel: '6.3.3.10 - Cargo dosing (dyes, additives)', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '6.4.1 - Shore-based simulator courses',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '6.4.1.2 - Procedures specify the time frame for initial and refresher training', checked: false, expanded: false },




                ]
            },
            {
                processlabel: '6.4.2 - Comprehensive audits are completed by a suitably qualified and experience company representative',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '6.4.2.1.1 - The Audit may look at operational practices and compliance with industry guidelines and company procedures', checked: false, expanded: false },
                    { processlabel: '6.4.2.1.2 - The Audit may look at skills and proficiency levels of the personnel', checked: false, expanded: false },
                    { processlabel: '6.4.2.1.3 - The Audit may look at the effectiveness of the team during all stages of the operations', checked: false, expanded: false },
                    { processlabel: '6.4.2.1.4 - The Audit may look at the opportunity to promote robust practices', checked: false, expanded: false },
                    { processlabel: '6.4.2.1.5 - The Audit may look at identifying additional training needs', checked: false, expanded: false },
                    { processlabel: '6.4.2.1.6 - The Audit may look at supervision of Junior Officers and training of cadets', checked: false, expanded: false },
                    { processlabel: '6.4.2.1.7 - The Audit may look at record keeping', checked: false, expanded: false },
                    { processlabel: '6.4.2.2 - Corrective actions are assigned, verified and closed out in a specified time period', checked: false, expanded: false },



                ]
            },




        ]
    },

    {
        processlabel: '6A - Mooring and Anchoring Operations',
        checked: false,
        expanded: false,
        children: [
            {
                processlabel: '6A.1.1 - Procedures for mooring and anchoring operations', checked: false, expanded: false,
                children: [
                    { processlabel: '6A.1.1.1.1 - The procedures include roles and responsibilities', checked: false, expanded: false },
                    { processlabel: '6A.1.1.1.2 - The procedures include requirements for risk assessments', checked: false, expanded: false },
                    { processlabel: '6A.1.1.1.3 - The procedures include mooring arrangements and layout', checked: false, expanded: false },
                    { processlabel: '6A.1.1.1.4 - The procedures include anchoring methods', checked: false, expanded: false },
                    { processlabel: '6A.1.1.1.5 - The procedures include use of main engine (and thrusters if fitted)', checked: false, expanded: false },
                    { processlabel: '6A.1.1.2 - Guidance ensures protection of personnel and safe operation', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '6A.1.2 - mooring and anchoring equipment included in PMS', checked: false, expanded: false,
                children: [
                    {
                        processlabel: '6A.1.2.1 - PMS covers all mooring equipment', checked: false, expanded: false,
                        children: [
                            { processlabel: '6A.1.2.1.1 - Winches and windlasses', checked: false, expanded: false },
                            { processlabel: '6A.1.2.1.2 - Roller fairleads, panamas, bow chain stoppers', checked: false, expanded: false },
                            { processlabel: '6A.1.2.1.3 - Hydraulic, steam, or electrical drive systems', checked: false, expanded: false },
                            { processlabel: '6A.1.2.1.4 - Emergency towing systems', checked: false, expanded: false },



                        ]
                    },
                    { processlabel: '6A.1.2.2 - Winch and windlass brake testing', checked: false, expanded: false },




                ]
            },

            {
                processlabel: '6A.1.3 - Condition of mooring ropes, wires, tails and shackles',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '6A.1.3.1.1 - Procedures may include instructions for care and stowage', checked: false, expanded: false },
                    { processlabel: '6A.1.3.1.2 - Procedures may include required inspection intervals and records', checked: false, expanded: false },




                ]
            },
            {
                processlabel: '6A.1.4 - Procedures that address the use of tugs',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '6A.1.4.1.1 - Procedures may include the safe handling of ships’ lines or tug lines', checked: false, expanded: false },
                    { processlabel: '6A.1.4.1.2 - Procedures may include strong points for making tugs fast / designated push points', checked: false, expanded: false },




                ]
            },

            {
                processlabel: '6A.2.1 - Detailed procedures that address different types of mooring operation',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '6A.2.1.1.1 - Conventional berths', checked: false, expanded: false },
                    { processlabel: '6A.2.1.1.2 - Conventional buoy mooring, SPMs', checked: false, expanded: false },
                    { processlabel: '6A.2.1.1.3 - Tandem mooring to F(P)SO', checked: false, expanded: false },
                    { processlabel: '6A.2.1.1.4 - Double-banking at berths', checked: false, expanded: false },
                    { processlabel: '6A.2.1.1.5 - STS operations (including reverse STS)', checked: false, expanded: false },
                    { processlabel: '6A.2.1.1.6 - DP operations', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '6A.2.2 - Procedures address all aspects of anchoring operations',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '6.A.2.2.1.1 - Selecting the anchoring position', checked: false, expanded: false },
                    { processlabel: '6.A.2.2.1.2 - Methods of anchoring', checked: false, expanded: false },
                    { processlabel: '6.A.2.2.1.3 - Equipment design limitations and characteristics', checked: false, expanded: false },
                    { processlabel: '6.A.2.2.1.4 - Emergency anchoring', checked: false, expanded: false },
                    { processlabel: '6.A.2.2.1.5 - Actions when dragging / onset of bad weather', checked: false, expanded: false },
                    { processlabel: '6A.2.2.1.6 - Emergency departure from an anchorage', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '6A.2.3 - Procedures ensure that vessels remain safely moored at all times',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '6A.2.3.1.1 - Sufficient personnel onboard to tend moorings', checked: false, expanded: false },
                    { processlabel: '6A.2.3.1.2 - Weather forecasts/warnings are obtained', checked: false, expanded: false },
                    { processlabel: '6A.2.3.1.3 - Changes to environmental conditions are monitored', checked: false, expanded: false },
                    { processlabel: '6A.2.3.1.4 - Passing traffic is monitored', checked: false, expanded: false },
                    {
                        processlabel: '6A.2.3.2 - Vessel cannot remain safely moored, actions may include', checked: false, expanded: false,
                        children: [
                            { processlabel: '6A.2.3.2.1 - Deployment of additional moorings', checked: false, expanded: false },
                            { processlabel: '6A.2.3.2.2 - Engaging tugs to remain alongside', checked: false, expanded: false },
                            { processlabel: '6A.2.3.2.3 - Preparations for emergency departure', checked: false, expanded: false },



                        ]
                    },



                ]
            },
            {
                processlabel: '6A.2.4 - Procedures are in place for the inspection, maintenance and replacement of wires, ropes, tails and ancillary equipment',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '6A.2.4.1.1 - The procedures may include inspection methods and frequency', checked: false, expanded: false },
                    { processlabel: '6A.2.4.1.2 - The procedures may include maintenance requirements', checked: false, expanded: false },
                    { processlabel: '6A.2.4.1.3 - The procedures may include retirement criteria', checked: false, expanded: false },
                    { processlabel: '6A.2.4.1.4 - The procedures may include minimum spares', checked: false, expanded: false },

                    { processlabel: '6A.2.4.1.5 - The procedures may include stowage requirements', checked: false, expanded: false },
                    { processlabel: '6A.2.4.1.6 - The procedures may include record keeping', checked: false, expanded: false },
                    { processlabel: '6A.2.4.2.1 - The records may include date of bringing rope/wires into service', checked: false, expanded: false },
                    { processlabel: '6A.2.4.2.2 - The records may include identification and tagging of all equipment', checked: false, expanded: false },
                    { processlabel: '6A.2.4.2.3 - The records may include certification for all ropes/wires/tails/joining shackles', checked: false, expanded: false },
                    { processlabel: '6A.2.4.2.4 - The records may include dates of end for ending', checked: false, expanded: false },



                ]
            },

            {
                processlabel: '6A.3.1 - Requirements for personnel involved in mooring operations',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '6A.3.1.1.1 - The requirements may include designated person in charge at each location', checked: false, expanded: false },
                    { processlabel: '6A.3.1.1.2 - The requirements may include minimum numbers of personnel required at each location', checked: false, expanded: false },
                    { processlabel: '6A.3.1.1.3 - The requirements may include toolbox talk prior to mooring operations', checked: false, expanded: false },
                    { processlabel: '6A.3.1.1.4 - The requirements may include minimum training and experience requirements', checked: false, expanded: false },
                    { processlabel: '6A.3.1.1.5 - The requirements may include supervision of third party personnel', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '6A.4.3 - Comprehensive audit uses observation of mooring operations',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '6A.4.3.1 - All fleet vessels are audited annually', checked: false, expanded: false },
                    { processlabel: '6A.4.3.3 - The audit is followed by a report', checked: false, expanded: false },




                ]
            },




        ]
    },


    {
        processlabel: '7 - Management of change',
        checked: false,
        expanded: false,
        children: [
            {
                processlabel: '7.1.1 - Documented procedure for MOC', checked: false, expanded: false,
                children: [
                    {
                        processlabel: '7.1.1.1 - Addresses permanent and temporary changes', checked: false, expanded: false,
                    },
                    {
                        processlabel: '7.1.1.2.1 - These may include installation of new and modification of existing equipment', checked: false, expanded: false,
                    },
                    {
                        processlabel: '7.1.1.2.2 - These may include temporary isolation and reactivation of alarms', checked: false, expanded: false,
                    },
                    {
                        processlabel: '7.1.1.2.3 - These may include changes and/or upgrades to software', checked: false, expanded: false,
                    },




                ]
            },




        ]
    },


    {
        processlabel: '8 - Incident Reporting, Investigation and Analysis',
        checked: false,
        expanded: false,
        children: [
            {
                processlabel: '8.1.1 - Prompt reporting and investigation of incidents',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '8.1.1.1.1 - Procedures may include definitions of reportable incidents', checked: false, expanded: false },
                    { processlabel: '8.1.1.1.2 - Procedures may include person/department responsible for investigation', checked: false, expanded: false },
                    { processlabel: '8.1.1.1.3 - Procedures may include description of the investigation process', checked: false, expanded: false },


                ]
            },
            {
                processlabel: '8.1.2 - Mandatory notifications are carried out',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '8.1.2.1.1 - Mandatory reports include notifications to company DPA/CSO', checked: false, expanded: false },
                    { processlabel: '8.1.2.1.2 - Mandatory reports include notifications to Flag State', checked: false, expanded: false },
                    { processlabel: '8.1.2.1.3 - Mandatory reports include notifications to Coastal Authorities and/or Port State', checked: false, expanded: false },
                    { processlabel: '8.1.2.1.4 - Mandatory reports include notifications to Classification Society', checked: false, expanded: false },
                    { processlabel: '8.1.2.1.5 - Mandatory reports include notifications to Qualified Individual, if applicable', checked: false, expanded: false },


                ]
            },
            {
                processlabel: '8.1.4 - Incidents are investigated and analysed',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '8.1.4.1 - Corrective and preventative actions are identified', checked: false, expanded: false },
                    { processlabel: '8.1.4.2 - Investigation and analysis accurately establish the root causes', checked: false, expanded: false },



                ]
            },

        ]
    },

    {
        processlabel: '9 - Safety Management - Shore',
        checked: false,
        expanded: false,
        children: [
            {
                processlabel: '9.1.3 - Documented risk assessment system',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '9.1.3.1 - Identify hazards and assess risk levels arising from work', checked: false, expanded: false },




                ]
            },
            {
                processlabel: '9.1.4 - Permit to work system',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '9.1.4.1 - Permit to work is used to control risks associated with hazardous tasks', checked: false, expanded: false },
                    { processlabel: '9.1.4.2 - Management approval for higher risk activities', checked: false, expanded: false },




                ]
            },
            {
                processlabel: '9.2.1 - Risk assessments are used to develop safe working procedures',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '9.2.1.1 - All risk mitigation measures incorporated into the safe working procedures', checked: false, expanded: false },
                    { processlabel: '9.2.1.2 - Industry organisations referred to when compiling risk assessments', checked: false, expanded: false },
                    { processlabel: '9.2.1.3 - Risk assessments are reviewed and updated', checked: false, expanded: false },




                ]
            },
            {
                processlabel: '9.2.2 - Risk assessing new, non-routine and unplanned tasks',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '9.2.2.1 - Where no safe work procedure, risk assessment carried out and approved', checked: false, expanded: false },
                    { processlabel: '9.2.2.2 - Alternative methods of work considered and documented', checked: false, expanded: false },




                ]
            },
            {
                processlabel: '9.2.3 - Risk assessments for new, non-routine and unplanned tasks are available',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '9.2.3.1 - Risk assessments are assessed by shore-based personnel', checked: false, expanded: false },
                    { processlabel: '9.2.3.2 - Personnel are familiarised with content of risk assessments', checked: false, expanded: false },




                ]
            },
            {
                processlabel: '9.2.4 - All mitigation measures completed prior work',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '9.2.4.1.1 - Procedures may include permit to work system for both planned and unplanned tasks', checked: false, expanded: false },
                    { processlabel: '9.2.4.1.2 - Procedures may include risk assessment form to confirm implementation', checked: false, expanded: false },
                    { processlabel: '9.2.4.2 - Final approval subject to implementation of mitigation measures', checked: false, expanded: false },




                ]
            },
            {
                processlabel: '9.2.5 - Procedures manage the safety of contractors',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '9.2.5.1 - Define and identify contractors', checked: false, expanded: false },
                    { processlabel: '9.2.5.2 - Establish responsibilities between contractors and vessel', checked: false, expanded: false },
                    { processlabel: '9.2.5.3 - Safety inductions are conducted with contractors', checked: false, expanded: false },
                    { processlabel: '9.2.5.4 - Establish work management process', checked: false, expanded: false },
                    { processlabel: '9.2.5.5 - Ensure compliance with company HSSE policies', checked: false, expanded: false },




                ]
            },
            {
                processlabel: '9.3.2 - Propriety safety tools are used to encourage hazard identification',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '9.3.2.1.1 - Such tools may include Unsafe Act Awareness programmes', checked: false, expanded: false },
                    { processlabel: '9.3.2.1.2 - Such tools may include behaviour-based safety system.', checked: false, expanded: false },
                    { processlabel: '9.3.2.1.3 - Such tools may include concentrated safety awareness campaigns', checked: false, expanded: false },
                    { processlabel: '9.3.2.2 - Campaigns encourage a strong safety culture', checked: false, expanded: false },




                ]
            },

        ]
    },

    {
        processlabel: '9A - Safety Management - Fleet',
        checked: false,
        expanded: false,
        children: [
            {
                processlabel: '9A.1.1 - Safety inspections by the designated safety officer',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '9A.1.1.1.1 - Identify hazards and potential hazards', checked: false, expanded: false },
                    { processlabel: '9A.1.1.1.2 - Include all accessible areas of the vessel', checked: false, expanded: false },
                    { processlabel: '9A.1.1.1.3 - Recorded and reviewed at the monthly safety meeting', checked: false, expanded: false },
                    { processlabel: '9A.1.1.2 - Frequency and format of the inspections', checked: false, expanded: false },
                    { processlabel: '9A.1.1.3 - Safety officer is suitably experienced and trained', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '9A.1.2 - All personnel identify, report, (address) hazards',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '9A.1.2.1 - Any identified hazards are addressed', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '9A.1.3 - Safety meetings are held at least monthly',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '9A.1.3.1 - Attended by all available personnel and minutes recorded', checked: false, expanded: false },
                    { processlabel: '9A.1.3.2 - Forum which encourages personnel to actively participate', checked: false, expanded: false },
                    { processlabel: '9A.1.3.3.1 - The safety meeting is used to raise safety awareness', checked: false, expanded: false },
                    { processlabel: '9A.1.3.3.2 - The safety meeting is used to voice safety concerns and identify remedial actions', checked: false, expanded: false },
                    { processlabel: '9A.1.3.3.3 - The safety meeting is used to promulgate lessons learnt', checked: false, expanded: false },
                    { processlabel: '9A.1.3.4 - Company reviews and responds to safety meeting minutes', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '9A.1.4 - Procedures require daily work planning meetings',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '9A.1.4.1.1 - Work planning agrees the scope of the work to be undertaken', checked: false, expanded: false },
                    { processlabel: '9A.1.4.1.2 - Work planning identifies any operational or departmental conflict', checked: false, expanded: false },
                    { processlabel: '9A.1.4.1.3 - Work planning identifies personnel requirements', checked: false, expanded: false },
                    { processlabel: '9A.1.4.1.4 - Work planning identifies tools and equipment required', checked: false, expanded: false },
                    { processlabel: '9A.1.4.1.5 - Work planning establishes appropriate PPE requirements', checked: false, expanded: false },
                    { processlabel: '9A.1.4.1.6 - Work planning ensures compliance with work and rest hours', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '9A.2.1 - Intervention to prevent unsafe acts and unsafe conditions',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '9A.2.1.1.1 - Safety intervention techniques used may include unsafe Act Awareness and intervention', checked: false, expanded: false },
                    { processlabel: '9A.2.1.1.2 - Safety intervention techniques used may include stop work authority', checked: false, expanded: false },
                    { processlabel: '9A.2.1.1.3 - Safety intervention techniques used may include tool box talks', checked: false, expanded: false },
                    { processlabel: '9A.2.1.1.4 - Safety intervention techniques used may include safety observations', checked: false, expanded: false },
                    { processlabel: '9A.2.1.1.5 - Safety intervention techniques used may include progress is reviewed at monthly safety meetings', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '9A.2.2 - Training in hazard identification is provided to vessel personnel',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '9A.2.2.1 - Various levels of training are provided', checked: false, expanded: false },



                ]
            },

        ]
    },


    {
        processlabel: '10 - Environmental and Energy Management',
        checked: false,
        expanded: false,
        children: [
            {
                processlabel: '10.1.2 - Sources of emissions attributable to vessel identified',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '10.1.2.1.1 - Sources could include funnel emissions (CO2, NOx, SOx, particulate matter)', checked: false, expanded: false },
                    { processlabel: '10.1.2.1.2 - Sources could include greenhouse gases', checked: false, expanded: false },
                    { processlabel: '10.1.2.1.3 - Sources could include garbage', checked: false, expanded: false },
                    { processlabel: '10.1.2.1.4 - Sources could include Volatile Organic Compounds (VOC)', checked: false, expanded: false },
                    { processlabel: '10.1.2.1.5 - Sources could include cargo residues', checked: false, expanded: false },
                    { processlabel: '10.1.2.1.6 - Sources could include oil emissions (stern tube lube oil, bilge, sludge)', checked: false, expanded: false },
                    { processlabel: '10.1.2.1.7 - Sources could include effluent discharges (IGS discharge, grey water)', checked: false, expanded: false },
                    { processlabel: '10.1.2.1.8 - Sources could include ballast water', checked: false, expanded: false },
                    { processlabel: '10.1.2.1.9 - Sources could include sewage', checked: false, expanded: false },
                    { processlabel: '10.1.2.1.10 - Sources could include antifouling paints', checked: false, expanded: false },
                    { processlabel: '10.1.2.1.11 - Sources could include noise, including underwater disturbance', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '10.1.3 - Emissions are always within permitted levels',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '10.1.3.1.1 - Procedures may include methods of minimising emissions', checked: false, expanded: false },
                    { processlabel: '10.1.3.1.2 - Procedures may include identification of applicable regulations', checked: false, expanded: false },
                    { processlabel: '10.1.3.1.3 - Procedures may include environmentally responsible disposal methods', checked: false, expanded: false },
                    { processlabel: '10.1.3.1.4 - Procedures may include emissions monitoring', checked: false, expanded: false },
                    { processlabel: '10.1.3.1.5 - Procedures may include fuel analysis', checked: false, expanded: false },
                    { processlabel: '10.1.3.1.6 - Procedures may include VOC management', checked: false, expanded: false },



                ]
            },

        ]
    },


    {
        processlabel: '11 - Emergency Preparedness',
        checked: false,
        expanded: false,
        children: [
            {
                processlabel: '11.1.1 - Vessel emergency response plans cover all credible scenarios',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '11.1.1.1 - Emergency response plans are reviewed at least annually', checked: false, expanded: false },
                    { processlabel: '11.1.1.2 - Reviewed following any incident or drill', checked: false, expanded: false },




                ]
            },

        ]
    },

    {
        processlabel: '12 - Inspections',
        checked: false,
        expanded: false,
        children: [
            {
                processlabel: '12.1.1 - Specific format used for reporting vessel inspections',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '12.1.1.1 - The format is used as basis for all inspections', checked: false, expanded: false },
                    { processlabel: '12.1.1.2 - The format covers all areas of the vessel and equipment', checked: false, expanded: false },
                    { processlabel: '12.1.1.3 - The format is controlled', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '12.1.2 - At least two inspections of each vessel a year',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '12.1.2.1 - Conducted by suitably experienced superintendent(s)', checked: false, expanded: false },
                    { processlabel: '12.1.2.2 - A report is reviewed/signed off by shore management', checked: false, expanded: false },
                    { processlabel: '12.1.2.3 - Provides management with comprehensive overview', checked: false, expanded: false },
                    { processlabel: '12.1.2.4 - Records are kept of the inspections and reviews', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '12.2.1 - Format is at least equivalent to OCIMF, CDI or EBIS',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '12.2.1.1 - Format in addition incorporates', checked: false, expanded: false },
                    { processlabel: '12.2.1.2 - Company specific items', checked: false, expanded: false },
                    { processlabel: '12.2.1.3 - Areas identified from lessons learnt', checked: false, expanded: false },
                    { processlabel: '12.2.1.4 - Company and industry best practice', checked: false, expanded: false },
                    { processlabel: '12.2.1.5 - Where applicable, vessel type specific items', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '12.2.2 - Deficiencies tracked through to close out',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '12.2.2.1 - Deficiencies tracked to close out within specified time frame', checked: false, expanded: false },
                    { processlabel: '12.2.2.2 - Regular checks are made on the status of open items', checked: false, expanded: false },
                    { processlabel: '12.2.2.3 - A summary is provided to management on a quarterly basis', checked: false, expanded: false },



                ]
            },

        ]
    },

    {
        processlabel: '12A - Audits',
        checked: false,
        expanded: false,
        children: [
            {
                processlabel: '12A.1.1 - Documented audit procedures and standard audit format',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '12A.1.1.1 - Formats designed for ISM, the ISPS , ISO and company internal audits', checked: false, expanded: false },




                ]
            },
            {
                processlabel: '12A.3.1 - Non-conformities are closed out within the prescribed time frame',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '12A.3.1.1 - Non-conformities are tracked through to completion', checked: false, expanded: false },
                    { processlabel: '12A.3.1.2 - Audit status report reported to senior management', checked: false, expanded: false },
                    { processlabel: '12A.3.1.3 - Non-conformities that cannot be closed out within the original time frame', checked: false, expanded: false },



                ]
            },

        ]
    },


    {
        processlabel: '13 - Maritime Security',
        checked: false,
        expanded: false,
        children: [
            {
                processlabel: '13.1.1 - Documented security plans are in place',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '13.1.1.2.2 - The plans cover all aspects of activities including vessels', checked: false, expanded: false },
                    { processlabel: '13.1.1.2.3 - The plans cover all aspects of activities including personnel', checked: false, expanded: false },




                ]
            },
            {
                processlabel: '13.1.2 - The plans cover all aspects of activities including personnel responsible for security related matters are identified',
                checked: false,
                expanded: false,

            },
            {
                processlabel: '13.1.3 - Measures developed to mitigate / respond to all identified threats to vessels',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '13.1.3.1.1 - Mitigating measures may include access control', checked: false, expanded: false },
                    { processlabel: '13.1.3.1.2 - Mitigating measures may include physical security measures', checked: false, expanded: false },
                    { processlabel: '13.1.3.1.3 - Mitigating measures may include drills and training', checked: false, expanded: false },
                    { processlabel: '13.1.3.1.4 - Mitigating measures may include security patrols', checked: false, expanded: false },
                    { processlabel: '13.1.3.1.5 - Mitigating measures may include searches', checked: false, expanded: false },
                    { processlabel: '13.1.3.2 - Contingency plans are in place to respond to any potential breaches of security', checked: false, expanded: false },



                ]
            },
            {
                processlabel: '13.2.3 - Policy and procedures include cyber security',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '13.2.3.1.1 - Risks to IT systems may include deliberate and unauthorised breaches', checked: false, expanded: false },
                    { processlabel: '13.2.3.1.2 - Risks to IT systems may include unintentional or accidental breaches', checked: false, expanded: false },
                    { processlabel: '13.2.3.1.3 - Risks to IT systems may include inadequate system integrity, such as firewalls and/or virus protection', checked: false, expanded: false },
                    {
                        processlabel: '13.2.3.2 - Systems with direct or indirect communication links are identified', checked: false, expanded: false,
                        children: [
                            { processlabel: '13.2.3.2.1 - Navigation systems', checked: false, expanded: false },
                            { processlabel: '13.2.3.2.2 - Engineering systems', checked: false, expanded: false },
                            { processlabel: '13.2.3.2.3 - Control systems', checked: false, expanded: false },
                            { processlabel: '13.2.3.2.4 - Communication systems', checked: false, expanded: false },



                        ]
                    },
                    { processlabel: '13.2.3.3 - Procedures, may refer to relevant current industry guidance', checked: false, expanded: false },




                ]
            },
            {
                processlabel: '13.2.4 - The company actively promotes cyber security awareness',
                checked: false,
                expanded: false,
                children: [
                    { processlabel: '13.2.4.1.1 - Awareness includes the locking of unattended work stations', checked: false, expanded: false },
                    { processlabel: '13.2.4.1.2 - Awareness includes the safeguarding of passwords', checked: false, expanded: false },
                    { processlabel: '13.2.4.1.3 - Awareness includes no use of unauthorised software', checked: false, expanded: false },
                    { processlabel: '13.2.4.1.4 - Awareness includes management of phishing emails', checked: false, expanded: false },
                    { processlabel: '13.2.4.1.5 - Awareness includes the responsible use of social media', checked: false, expanded: false },
                    { processlabel: '13.2.4.1.6 - Awareness includes the prevention of misuse of portable storage and memory sticks', checked: false, expanded: false },



                ]
            },

        ]
    },
];