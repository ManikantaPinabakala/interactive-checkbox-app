import React, { useState, useRef, useEffect } from "react";

type ItemList = {
  [key: string]: string[];
};

type CheckedState = {
  [key: string]: {
    [key: string]: boolean;
  };
};

interface CheckboxGroupProps {
  title: string;
  group: string;
  parentRef: React.RefObject<HTMLInputElement | null>;
}

const App = () => {
  const [items] = useState<ItemList>({
    fruits: ["Apple", "Banana", "Cherry"],
    vegetables: ["Carrot", "Broccoli", "Spinach"],
    drinks: ["Water", "Juice", "Soda"],
  });

  const [checkedState, setCheckedState] = useState<CheckedState>({
    fruits: { Apple: false, Banana: false, Cherry: false },
    vegetables: { Carrot: false, Broccoli: false, Spinach: false },
    drinks: { Water: false, Juice: false, Soda: false },
  });

  const fruitRef = useRef<HTMLInputElement>(null);
  const vegetableRef = useRef<HTMLInputElement>(null);
  const drinkRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    updateIndeterminate(fruitRef, "fruits");
    updateIndeterminate(vegetableRef, "vegetables");
    updateIndeterminate(drinkRef, "drinks");
  }, [checkedState]);

  // Handler to update the indeterminate state of parent checkboxes
  const updateIndeterminate = (
    ref: React.RefObject<HTMLInputElement | null>,
    group: string
  ) => {
    if (!ref.current) return;
    const groupItems = items[group];
    const checkedCount = groupItems.filter(
      (item) => checkedState[group][item]
    ).length;
    const isAllChecked = checkedCount === groupItems.length;
    const isSomeChecked = checkedCount > 0 && checkedCount < groupItems.length;
    ref.current.checked = isAllChecked;
    ref.current.indeterminate = isSomeChecked;
  };

  // Handler for child checkbox changes
  const handleChildChange = (group: string, item: string) => {
    setCheckedState((prevState) => ({
      ...prevState,
      [group]: {
        ...prevState[group],
        [item]: !prevState[group][item],
      },
    }));
  };

  // Handler for parent checkbox changes
  const handleParentChange = (group: string) => {
    const isChecked = items[group].every((item) => checkedState[group][item]);
    const newState = items[group].reduce((acc, item) => {
      acc[item] = !isChecked;
      return acc;
    }, {} as { [key: string]: boolean });

    setCheckedState((prevState) => ({
      ...prevState,
      [group]: newState,
    }));
  };

  const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
    title,
    group,
    parentRef,
  }) => (
    <div className="p-6 bg-white rounded-lg shadow-md border border-gray-200">
      <div className="flex items-center mb-4">
        <input
          type="checkbox"
          id={group}
          ref={parentRef}
          onChange={() => handleParentChange(group)}
          className="h-5 w-5 text-indigo-600 rounded-md transition duration-150 ease-in-out border-gray-300"
        />
        <label
          htmlFor={group}
          className="ml-3 text-lg font-medium text-gray-800 cursor-pointer"
        >
          {title}
        </label>
      </div>
      <div className="ml-6 space-y-2">
        {items[group].map((item) => (
          <div key={item} className="flex items-center">
            <input
              type="checkbox"
              id={item}
              checked={checkedState[group][item]}
              onChange={() => handleChildChange(group, item)}
              className="h-4 w-4 text-indigo-600 rounded-md transition duration-150 ease-in-out border-gray-300"
            />
            <label
              htmlFor={item}
              className="ml-3 text-sm text-gray-700 cursor-pointer"
            >
              {item}
            </label>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center justify-center font-sans">
      <div className="container mx-auto max-w-2xl space-y-8">
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-6">
          Interactive Checkbox Groups
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <CheckboxGroup title="Fruits" group="fruits" parentRef={fruitRef} />
          <CheckboxGroup
            title="Vegetables"
            group="vegetables"
            parentRef={vegetableRef}
          />
          <CheckboxGroup title="Drinks" group="drinks" parentRef={drinkRef} />
        </div>
      </div>
    </div>
  );
};

export default App;
