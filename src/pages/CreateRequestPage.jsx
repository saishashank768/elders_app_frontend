import { useState } from 'react';
import { Navbar } from '@components/Navbar/Navbar';
import { Footer } from '@components/Footer';
import { FormStepper } from '@components/FormStepper';
import { Modal } from '@components/Modal/Modal';
import { Upload, X } from 'lucide-react';
import { CATEGORIES, URGENCY_LEVELS } from '@design-system/tokens';

const FORM_STEPS = [
  { id: 'category', label: 'Category', description: 'What do you need?' },
  { id: 'description', label: 'Details', description: 'Tell us more' },
  { id: 'image', label: 'Photo', description: 'Add image' },
  { id: 'contact', label: 'Contact', description: 'Your details' },
  { id: 'preview', label: 'Review', description: 'Confirm' },
];

export const CreateRequestPage = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [formData, setFormData] = useState({
    category: '',
    urgency: 'medium',
    title: '',
    description: '',
    quantity: 1,
    image: null,
    location: '',
    contact_name: '',
    contact_phone: '',
  });

  const handleNext = () => {
    if (currentStep < FORM_STEPS.length - 2) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowPreview(true);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting request:', formData);
    alert('Request created successfully!');
  };

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-poppins font-bold text-primary mb-2">
              Create a Request
            </h1>
            <p className="text-text-light">Help others by letting the community know what you need</p>
          </div>

          {/* Stepper */}
          <div className="mb-12">
            <FormStepper steps={FORM_STEPS} currentStep={currentStep} />
          </div>

          {/* Form Content */}
          <div className="bg-white rounded-lg shadow-subtle border border-neutral-200 p-6 md:p-8">
            <form onSubmit={handleSubmit}>
              {/* Step 1: Category & Urgency */}
              {currentStep === 0 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-text mb-3">
                      What do you need help with?
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {CATEGORIES.filter((c) => c.id !== 'other').map((category) => (
                        <button
                          key={category.id}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, category: category.id }))}
                          className={`p-4 rounded-lg border-2 transition-all text-center ${
                            formData.category === category.id
                              ? 'border-primary bg-primary/10'
                              : 'border-neutral-200 hover:border-primary'
                          }`}
                        >
                          <p className="font-medium">{category.label}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-text mb-3">
                      How urgent is this?
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {URGENCY_LEVELS.map((level) => (
                        <button
                          key={level.id}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, urgency: level.id }))}
                          className={`p-3 rounded-lg border-2 transition-all font-medium text-sm ${
                            formData.urgency === level.id
                              ? 'border-primary bg-primary/10'
                              : 'border-neutral-200 hover:border-primary'
                          }`}
                        >
                          {level.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Description */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Title
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      placeholder="Brief title of your request"
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Description
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Describe what you need in detail..."
                      rows={4}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Quantity
                    </label>
                    <input
                      type="number"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      min="1"
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Image Upload */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-text mb-3">
                      Upload an image
                    </label>
                    <div className="border-2 border-dashed border-neutral-300 rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="image-upload"
                      />
                      <label htmlFor="image-upload" className="cursor-pointer block">
                        <Upload className="w-8 h-8 text-text-light mx-auto mb-2" />
                        <p className="font-medium text-text">Upload image</p>
                        <p className="text-sm text-text-light">or drag and drop</p>
                      </label>
                    </div>

                    {formData.image && (
                      <div className="mt-4 relative inline-block">
                        <img
                          src={URL.createObjectURL(formData.image)}
                          alt="Preview"
                          className="w-full h-40 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, image: null }))}
                          className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Step 4: Contact Info */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="City, Area, Address"
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Contact Name
                    </label>
                    <input
                      type="text"
                      name="contact_name"
                      value={formData.contact_name}
                      onChange={handleInputChange}
                      placeholder="Your name"
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-text mb-2">
                      Contact Phone
                    </label>
                    <input
                      type="tel"
                      name="contact_phone"
                      value={formData.contact_phone}
                      onChange={handleInputChange}
                      placeholder="10-digit phone number"
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-3 mt-8 pt-6 border-t border-neutral-200">
                {currentStep > 0 && (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="px-6 py-3 border border-neutral-300 rounded-lg font-medium hover:bg-neutral-50 transition-colors"
                  >
                    Back
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNext}
                  className="ml-auto px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
                >
                  {currentStep === FORM_STEPS.length - 2 ? 'Review' : 'Next'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      {/* Preview Modal */}
      <Modal isOpen={showPreview} onClose={() => setShowPreview(false)} title="Review Your Request" size="lg">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs uppercase font-semibold text-text-light">Category</p>
              <p className="text-lg font-medium text-text">{formData.category}</p>
            </div>
            <div>
              <p className="text-xs uppercase font-semibold text-text-light">Urgency</p>
              <p className="text-lg font-medium text-text">{formData.urgency}</p>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase font-semibold text-text-light">Title</p>
            <p className="text-lg font-medium text-text">{formData.title}</p>
          </div>
          <div>
            <p className="text-xs uppercase font-semibold text-text-light">Description</p>
            <p className="text-text">{formData.description}</p>
          </div>
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setShowPreview(false)}
              className="flex-1 px-4 py-3 border border-neutral-300 rounded-lg font-medium hover:bg-neutral-50"
            >
              Edit
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700"
            >
              Create Request
            </button>
          </div>
        </div>
      </Modal>

      <Footer />
    </div>
  );
};

export default CreateRequestPage;
