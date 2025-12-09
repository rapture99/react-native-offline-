export interface TreeNode {
    label: string;
    checked: boolean;
    expanded: boolean;
    children?: TreeNode[];
}

const HardwareData: TreeNode[] =
    [
        {
            label: 'Ship General',
            checked: false,
            expanded: false,
            children: [
                {
                    label: 'Ship General ',
                    checked: false,
                    expanded: false,
                    children: [
                        { label: 'Ship General  ', checked: false, expanded: false },
                    ]
                },
                {
                    label: 'Vessel Certification',
                    checked: false,
                    expanded: false,
                    children: [
                        { label: 'Special Survey', checked: false, expanded: false }
                    ]
                },
                {
                    label: 'Consumable Items',
                    checked: false,
                    expanded: false,
                    children: [
                        { label: 'Miscellaneous Consumable Items', checked: false, expanded: false }
                    ]
                }
            ]
        },
        {
            label: 'Hull',
            checked: false,
            expanded: false,
            children: [
                {
                    label: 'Hull ',
                    checked: false,
                    expanded: false,
                },
                {
                    label: 'Tanks',
                    checked: false,
                    expanded: false,
                    children: [
                        { label: 'Cofferdams, Void and Misc Tanks', checked: false, expanded: false },
                        { label: 'Engine Room Tanks', checked: false, expanded: false },
                        { label: 'Cargo and Ballast Tanks', checked: false, expanded: false }
                    ]
                },
                {
                    label: 'Accommodation Block',
                    checked: false,
                    expanded: false,
                    children: [
                        { label: 'Accommodation Block ', checked: false, expanded: false },
                        { label: 'Doors and Windows', checked: false, expanded: false },
                        { label: 'Internal Fixtures and Fittings', checked: false, expanded: false }
                    ]
                },
                {
                    label: 'Hull Outfitting',
                    checked: false,
                    expanded: false,
                    children: [
                        { label: 'External Handrails and Ladders', checked: false, expanded: false },
                        { label: 'Hull Fittings', checked: false, expanded: false },
                        { label: 'External Lifting Equipment', checked: false, expanded: false },
                        { label: 'Funnel Space', checked: false, expanded: false }
                    ]
                },
                {
                    label: 'Material Protection - External',
                    checked: false,
                    expanded: false,
                },
                {
                    label: 'Sea Water System - Antifouling',
                    checked: false,
                    expanded: false,
                }
            ]
        },
        {
            label: 'Equipment for Cargo',
            checked: false,
            expanded: false,
            children: [
                {
                    label: 'Discharging Systems ',
                    checked: false,
                    expanded: false,
                },
                {
                    label: 'Gas/Vent Systems - Cargo Holds & Tanks',
                    checked: false,
                    expanded: false,
                    children: [
                        { label: 'Vent/Gas Freeing Systems', checked: false, expanded: false },
                        { label: 'Cargo System Protection Devices', checked: false, expanded: false },
                        { label: 'Inert Gas Systems', checked: false, expanded: false }
                    ]
                },
                {
                    label: 'Auxiliary Systems & Equipment - Cargo',
                    checked: false,
                    expanded: false,
                    children: [
                        { label: 'Cargo System Instrumentation', checked: false, expanded: false },
                        { label: 'Cooling Water Systems for Cargo Eq', checked: false, expanded: false },

                    ]
                },


            ]
        },
        {
            label: 'Ship Equipment',
            checked: false,
            expanded: false,
            children: [
                {
                    label: 'Manoeuvring Equipment',
                    checked: false,
                    expanded: false,
                    children: [
                        { label: 'Rudder', checked: false, expanded: false },
                        { label: 'Rudder Carriers, Stocks, Bearings', checked: false, expanded: false },
                        { label: 'Steering Gear', checked: false, expanded: false },
                        { label: 'Thruster', checked: false, expanded: false },
                    ]
                },
                {
                    label: 'Navigation Equipment',
                    checked: false,
                    expanded: false,
                    children: [
                        { label: 'Radar Plants', checked: false, expanded: false },
                        { label: 'Positioning Data Equipment', checked: false, expanded: false },
                        { label: 'Gyro Plants, Autopilots, Compasses', checked: false, expanded: false },
                        { label: 'Echo Sounders and Logs', checked: false, expanded: false },
                        { label: 'Trim & Load Indicators', checked: false, expanded: false },
                        { label: 'Misc Nautical Equipment', checked: false, expanded: false },
                        { label: 'Masts', checked: false, expanded: false },
                        { label: 'Integrated Navigation Systems', checked: false, expanded: false },

                    ]
                },
                {
                    label: 'Communication Equipment',
                    checked: false,
                    expanded: false,
                    children: [
                        { label: 'MF/HF including GMDSS', checked: false, expanded: false },
                        { label: 'Lifeboat Communication Equipment', checked: false, expanded: false },
                        { label: 'External Communication / Sat Comms', checked: false, expanded: false },
                        { label: 'VHF/UHF Telephones', checked: false, expanded: false },
                        { label: 'Internal Communication Systems', checked: false, expanded: false },
                        { label: 'Light, Sound & Signal Equipment', checked: false, expanded: false },

                    ]
                },
                {
                    label: 'Anchoring, Mooring & Towing Equipment',
                    checked: false,
                    expanded: false,
                    children: [
                        { label: 'Anchors And Chains', checked: false, expanded: false },
                        { label: 'Windlasses And Winches', checked: false, expanded: false },
                        { label: 'Fixed Mooring Equipment', checked: false, expanded: false },
                        { label: 'Towing Equipment', checked: false, expanded: false },

                    ]
                },
                {
                    label: 'Workshop Equipment',
                    checked: false,
                    expanded: false,
                    children: [
                        { label: 'E/R Tools And Welding Equipment', checked: false, expanded: false },
                        { label: 'Portable Tools & Equipment', checked: false, expanded: false },
                        { label: 'Painting Equipment', checked: false, expanded: false },
                        { label: 'Cleaning Plant / Equipment', checked: false, expanded: false },
                        { label: 'Garbage Disposal Plants / Incinerators', checked: false, expanded: false },

                    ]
                },
                {
                    label: 'Lifting & Transport Equipment',
                    checked: false,
                    expanded: false,
                    children: [
                        { label: 'Lifting Equipment - Machinery Spaces', checked: false, expanded: false },

                    ]
                },
                {
                    label: 'Special Equipment',
                    checked: false,
                    expanded: false,
                    children: [
                        { label: 'Condition Monitoring Equipment', checked: false, expanded: false },
                        { label: 'Vibration Cancellation Equipment', checked: false, expanded: false },
                        { label: 'Citadel', checked: false, expanded: false },
                        { label: 'Environmental Protection Equipment', checked: false, expanded: false },

                    ]
                },
            ]
        },
        {
            label: 'Equipment for Crew and Passengers',
            checked: false,
            expanded: false,
            children: [
                {
                    label: 'Lifesaving, Protection & Medical Equip', checked: false, expanded: false,
                    children: [
                        { label: 'Safety Training', checked: false, expanded: false },
                        { label: 'Lifeboats & Equipment', checked: false, expanded: false },
                        { label: 'Liferafts & Equipment', checked: false, expanded: false },
                        { label: 'Lifesaving, Safety & Emergency Equipment', checked: false, expanded: false },
                        { label: 'Medical Equipment', checked: false, expanded: false },
                    ]
                },
                { label: 'Sports / Entertainment Equipment', checked: false, expanded: false },
                {
                    label: 'Galley/Pantry Eq, Prov Plants, Laundry', checked: false, expanded: false,
                    children: [
                        { label: 'Galley Equipment', checked: false, expanded: false },
                        { label: 'Freezing/Refrig Systems - Provisions', checked: false, expanded: false },
                        { label: 'Laundry, Ironing & Drying Equipment', checked: false, expanded: false },

                    ]
                },
                {
                    label: 'Transport Equip - Crew & Prov', checked: false, expanded: false,
                    children: [
                        { label: 'Personnel Lifts', checked: false, expanded: false },
                        { label: 'Helipad And Associated Equipment', checked: false, expanded: false },

                    ]
                },
                {
                    label: 'Ventilation, A/C & Heating Systems', checked: false, expanded: false,
                    children: [
                        { label: 'Air-Conditioning Systems', checked: false, expanded: false },
                        { label: 'Fans - Machinery Spaces', checked: false, expanded: false },
                        { label: 'Fans - Other Spaces', checked: false, expanded: false },
                        { label: 'Fresh Water Supply Systems', checked: false, expanded: false },
                        { label: 'Sanitary Systems', checked: false, expanded: false },
                        { label: 'Bathroom Fixtures & Fittings', checked: false, expanded: false },

                    ]
                },
            ]
        },
        {
            label: 'Machinery Main Components',
            checked: false,
            expanded: false,
            children: [
                { label: 'Diesel Engines For Propulsion', checked: false, expanded: false },
                {
                    label: 'Shafting / Propellers', checked: false, expanded: false,
                    children: [
                        { label: 'Hydraulic Coupling', checked: false, expanded: false },
                        { label: 'Shafting / Propellers ', checked: false, expanded: false },
                    ]
                },
                {
                    label: 'Boilers, Steam & Gas Generators', checked: false, expanded: false,
                    children: [
                        { label: 'Auxiliary Boilers', checked: false, expanded: false },
                        { label: 'Exhaust Gas Boilers', checked: false, expanded: false },
                    ]
                },
                {
                    label: 'Main Electricity Power Production', checked: false, expanded: false,
                    children: [
                        { label: 'Diesel Generators', checked: false, expanded: false },
                    ]
                },
                {
                    label: 'Other Generators', checked: false, expanded: false,
                },
            ]
        },
        {
            label: 'Systems For Machinery Main Components',
            checked: false,
            expanded: false,
            children: [
                {
                    label: 'Fuel Systems', checked: false, expanded: false,
                    children: [
                        { label: 'Fuel General', checked: false, expanded: false },
                        { label: 'Fuel Oil Transfer Systems', checked: false, expanded: false },
                        { label: 'Fuel Oil Purification Plants', checked: false, expanded: false },
                        { label: 'Fuel Oil Supply Systems', checked: false, expanded: false },
                        { label: 'Fuel Gas System', checked: false, expanded: false },
                    ]
                },
                {
                    label: 'Lube Oil Systems', checked: false, expanded: false,
                    children: [
                        { label: 'Lube Oil General', checked: false, expanded: false },
                        { label: 'Lube Oil Transfer Systems', checked: false, expanded: false },
                        { label: 'Lube Oil Purification Plants', checked: false, expanded: false },
                        { label: 'Lube Oil Systems - Propulsion Machinery', checked: false, expanded: false },
                    ]
                },
                {
                    label: 'Cooling Systems', checked: false, expanded: false,
                    children: [
                        { label: 'Sea Water Cooling Systems', checked: false, expanded: false },
                        { label: 'Fresh Water Cooling Systems', checked: false, expanded: false },

                    ]
                },
                {
                    label: 'Compressed Air Systems', checked: false, expanded: false,
                    children: [
                        { label: 'Starting Air Systems', checked: false, expanded: false },
                        { label: 'Low Pressure Systems', checked: false, expanded: false },
                        { label: 'Nitrogen Generation Systems', checked: false, expanded: false },

                    ]
                },
                {
                    label: 'Exhaust Systems', checked: false, expanded: false,
                    children: [
                        { label: 'Exhaust Gas Systems', checked: false, expanded: false },

                    ]
                },
                {
                    label: 'Steam, Condensate & Feed Water Systems', checked: false, expanded: false,
                    children: [
                        { label: 'Chemical Dosing Systems', checked: false, expanded: false },
                        { label: 'Steam Systems', checked: false, expanded: false },
                        { label: 'Condensate Systems', checked: false, expanded: false },
                        { label: 'Feed Water Systems', checked: false, expanded: false },

                    ]
                },
                {
                    label: 'Fresh Water Production', checked: false, expanded: false,
                },
                {
                    label: 'Automation Systems', checked: false, expanded: false,
                    children: [
                        { label: 'Integrated Automation System (IAS)', checked: false, expanded: false },
                        { label: 'Automation Equipment - Alarm Systems', checked: false, expanded: false },
                        { label: 'Automation Equipment - Propulsion', checked: false, expanded: false },
                        { label: 'Automation Equipment - Boilers', checked: false, expanded: false },
                        { label: 'Automation Equipment - Power Generation', checked: false, expanded: false },
                        { label: 'Control Valves', checked: false, expanded: false },
                        { label: 'Automation Equipment - Other Machinery', checked: false, expanded: false },

                    ]
                },
            ]
        },
        {
            label: 'Ship Common Systems',
            checked: false,
            expanded: false,
            children: [
                {
                    label: 'Ballast / Bilge System', checked: false, expanded: false,
                    children: [
                        { label: 'Ballast System', checked: false, expanded: false },
                        { label: 'Bilge Systems', checked: false, expanded: false },
                        { label: 'Condensate Drain System', checked: false, expanded: false },
                    ]
                },
                {
                    label: 'Fire / Lifeboat Alarm & Fire Fighting', checked: false, expanded: false,
                    children: [
                        { label: 'Loose Firefighting Equipment & Clothing', checked: false, expanded: false },
                        { label: 'Fire Detect, Fire & L/Boat Alarm Systems', checked: false, expanded: false },
                        { label: 'Emergency Shutdown System', checked: false, expanded: false },
                        { label: 'Fire/W Down/Sprinkler Sys & Em Fire Pump', checked: false, expanded: false },
                        { label: 'Fire Fighting System - Co2', checked: false, expanded: false },
                        { label: 'Fire Fighting Systems - Dry Powder', checked: false, expanded: false },
                    ]
                },
                {
                    label: 'IT Computer Systems', checked: false, expanded: false,
                    children: [
                        { label: 'Surveillance Equipment', checked: false, expanded: false },
                        { label: 'Common Computer Systems', checked: false, expanded: false },
                    ]
                },
                {
                    label: 'Electric Power Supply', checked: false, expanded: false,
                    children: [
                        { label: 'Auto Voltage Regulator (A.V.R.)', checked: false, expanded: false },
                        { label: 'Transformers', checked: false, expanded: false },
                        { label: 'Batteries & Chargers', checked: false, expanded: false },
                        { label: 'Rectifiers & Converters', checked: false, expanded: false },
                        { label: 'Shore Supply System', checked: false, expanded: false },
                    ]
                },
                {
                    label: 'Common Electric Distribution Systems', checked: false, expanded: false,
                    children: [
                        { label: 'Common Electric Distribution Systems ', checked: false, expanded: false },
                        { label: 'Switchboards', checked: false, expanded: false },
                        { label: 'Emergency Switchboards', checked: false, expanded: false },
                        { label: 'Starters', checked: false, expanded: false },
                        { label: 'Distribution Panels & Boards', checked: false, expanded: false },
                    ]
                },
                {
                    label: 'Electric Cable Installation', checked: false, expanded: false,

                },
                {
                    label: 'Lighting', checked: false, expanded: false,
                    children: [
                        { label: 'Lighting - Machinery Spaces', checked: false, expanded: false },
                        { label: 'Lighting - Accommodation', checked: false, expanded: false },
                        { label: 'Lighting - Deck', checked: false, expanded: false },
                        { label: 'Emergency Lighting', checked: false, expanded: false },
                        { label: 'Electric Motors', checked: false, expanded: false },
                    ]
                },
            ]
        },
        {
            label: 'Consumables',
            checked: false,
            expanded: false,
            children: [
                {
                    label: 'Consumables ', checked: false, expanded: false,
                    children: [
                        { label: 'Lubricants', checked: false, expanded: false },
                        { label: 'Paints', checked: false, expanded: false },
                        { label: 'Chemicals', checked: false, expanded: false },
                        { label: 'Safety', checked: false, expanded: false },
                        { label: 'Medicine', checked: false, expanded: false },

                    ]
                },
                {
                    label: 'Loose Lifting Equipment', checked: false, expanded: false,
                    children: [
                        { label: 'Loose Lifting Equipment ', checked: false, expanded: false },


                    ]
                }
            ]
        }
    ];
export default HardwareData