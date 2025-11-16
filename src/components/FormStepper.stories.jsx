import { FormStepper } from '../FormStepper';
import { useState } from 'react';

export default {
  title: 'Components/FormStepper',
  component: FormStepper,
};

const steps = [
  { id: 'step1', label: 'Category', description: 'Choose category' },
  { id: 'step2', label: 'Details', description: 'Add details' },
  { id: 'step3', label: 'Upload', description: 'Upload image' },
  { id: 'step4', label: 'Review', description: 'Confirm' },
];

export const Default = {
  render: () => {
    const [current, setCurrent] = useState(0);
    return (
      <div className="p-8 bg-gray-50">
        <FormStepper steps={steps} currentStep={current} onStepClick={setCurrent} />
        <div className="mt-8 flex gap-2">
          <button
            onClick={() => setCurrent(Math.max(0, current - 1))}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Previous
          </button>
          <button
            onClick={() => setCurrent(Math.min(steps.length - 1, current + 1))}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Next
          </button>
        </div>
      </div>
    );
  },
};
