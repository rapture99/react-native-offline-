import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { PaperSelect } from "react-native-paper-select";

type MultiSelectProps = {
    //label?: string;
    options: string[];
    // selected: string[];
    // onChange: (next: string[]) => void;
    // placeholder?: string;
    // errorText?: string;
};

export function MultiSelectDropdown({ options }: MultiSelectProps) {
    const [state, setState] = useState({
        value: "",
        selectedList: [] as { _id: string; value: string }[],

        error: "",
    });
    const toListFormat = (arr: string[]) =>
        arr.map((item, idx) => ({
            _id: (idx + 1).toString(),
            value: item,
        }));
    const optionsList = toListFormat(options);
    return (
        <View style={{ padding: 12 }}>
            <PaperSelect
                label="Category"
                value={state.value}
                onSelection={(v: any) =>
                    setState({
                        ...state,
                        value: v.text,                // selected value as string
                        selectedList: v.selectedList, // selected item object(s)
                        error: "",
                    })
                }
                arrayList={optionsList}
                selectedArrayList={state.selectedList}
                errorText={state.error}
                multiEnable={false}
                textInputMode="outlined"
                textInputStyle={{ borderWidth: 0, padding: 5 }}
                textInputProps={{
                    right: undefined, // PaperSelect manages its icon
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    chips: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 8 },
    chip: { borderRadius: 8 },
});
