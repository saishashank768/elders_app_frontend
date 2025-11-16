import { CheckCircle, Circle } from 'lucide-react';
import clsx from 'clsx';

export const FormStepper = ({ steps, currentStep, onStepClick }) => {
  return (
    <div className="w-full">
      {/* Desktop - Horizontal */}
      <div className="hidden sm:flex items-center justify-between mb-8">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            {/* Step Circle */}
            <button
              onClick={() => onStepClick && onStepClick(step.id)}
              className={clsx(
                'w-10 h-10 rounded-full flex items-center justify-center font-medium text-sm transition-all',
                index < currentStep
                  ? 'bg-green-100 text-green-700'
                  : index === currentStep
                    ? 'bg-primary text-white shadow-subtle'
                    : 'bg-neutral-200 text-text'
              )}
            >
              {index < currentStep ? (
                <CheckCircle className="w-6 h-6" />
              ) : (
                index + 1
              )}
            </button>

            {/* Step Label */}
            <div className="ml-3 flex-1">
              <p className="text-xs uppercase font-semibold text-text-light">{step.label}</p>
              {step.description && (
                <p className="text-xs text-text-lighter">{step.description}</p>
              )}
            </div>

            {/* Divider */}
            {index < steps.length - 1 && (
              <div className={clsx(
                'h-1 flex-1 mx-3 rounded-full transition-colors',
                index < currentStep ? 'bg-green-200' : 'bg-neutral-200'
              )} />
            )}
          </div>
        ))}
      </div>

      {/* Mobile - Vertical */}
      <div className="sm:hidden mb-8 space-y-3">
        {steps.map((step, index) => (
          <button
            key={step.id}
            onClick={() => onStepClick && onStepClick(step.id)}
            className={clsx(
              'w-full p-4 rounded-lg border-2 text-left transition-all',
              index === currentStep
                ? 'border-primary bg-primary/5'
                : index < currentStep
                  ? 'border-green-300 bg-green-50'
                  : 'border-neutral-200 bg-white'
            )}
          >
            <div className="flex items-center gap-3">
              <div className={clsx(
                'w-8 h-8 rounded-full flex items-center justify-center font-medium text-sm',
                index < currentStep
                  ? 'bg-green-100 text-green-700'
                  : index === currentStep
                    ? 'bg-primary text-white'
                    : 'bg-neutral-200 text-text'
              )}>
                {index < currentStep ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  index + 1
                )}
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm text-text">{step.label}</p>
                {step.description && (
                  <p className="text-xs text-text-light">{step.description}</p>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-neutral-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300"
          style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
        />
      </div>
    </div>
  );
};

export default FormStepper;
