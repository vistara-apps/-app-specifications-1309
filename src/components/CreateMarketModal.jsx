import React, { useState } from 'react';
import { X, Plus, Minus, ExternalLink } from 'lucide-react';

export function CreateMarketModal({ onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    topic: '',
    outcomes: ['Yes', 'No'],
    duration: 7,
    resolution_source: '',
    description: ''
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.topic.trim()) {
      newErrors.topic = 'Topic is required';
    }

    if (formData.outcomes.length < 2) {
      newErrors.outcomes = 'At least 2 outcomes are required';
    }

    if (formData.outcomes.some(outcome => !outcome.trim())) {
      newErrors.outcomes = 'All outcomes must have valid text';
    }

    if (formData.duration < 1) {
      newErrors.duration = 'Duration must be at least 1 day';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const endTime = new Date();
      endTime.setDate(endTime.getDate() + formData.duration);
      
      onSubmit({
        ...formData,
        end_time: endTime.toISOString(),
        outcomes: formData.outcomes.filter(outcome => outcome.trim())
      });
    }
  };

  const addOutcome = () => {
    setFormData(prev => ({
      ...prev,
      outcomes: [...prev.outcomes, '']
    }));
  };

  const removeOutcome = (index) => {
    if (formData.outcomes.length > 2) {
      setFormData(prev => ({
        ...prev,
        outcomes: prev.outcomes.filter((_, i) => i !== index)
      }));
    }
  };

  const updateOutcome = (index, value) => {
    setFormData(prev => ({
      ...prev,
      outcomes: prev.outcomes.map((outcome, i) => i === index ? value : outcome)
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg shadow-card max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-bg">
          <h2 className="text-h2 font-semibold">Create New Market</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-bg rounded-md transition-colors duration-150"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Topic */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Market Topic *
            </label>
            <input
              type="text"
              value={formData.topic}
              onChange={(e) => setFormData(prev => ({ ...prev, topic: e.target.value }))}
              placeholder="e.g., Will Bitcoin reach $100,000 by end of 2024?"
              className="w-full px-3 py-2 bg-bg border border-surface rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            {errors.topic && (
              <p className="text-danger text-sm mt-1">{errors.topic}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Additional context or details about this market..."
              rows={3}
              className="w-full px-3 py-2 bg-bg border border-surface rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            />
          </div>

          {/* Outcomes */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Possible Outcomes *
            </label>
            <div className="space-y-2">
              {formData.outcomes.map((outcome, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={outcome}
                    onChange={(e) => updateOutcome(index, e.target.value)}
                    placeholder={`Outcome ${index + 1}`}
                    className="flex-1 px-3 py-2 bg-bg border border-surface rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  {formData.outcomes.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeOutcome(index)}
                      className="p-2 text-danger hover:bg-danger/10 rounded-md transition-colors duration-150"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addOutcome}
                className="flex items-center gap-2 text-base-light hover:text-base text-sm font-medium transition-colors duration-150"
              >
                <Plus className="w-4 h-4" />
                Add Outcome
              </button>
            </div>
            {errors.outcomes && (
              <p className="text-danger text-sm mt-1">{errors.outcomes}</p>
            )}
          </div>

          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Duration (days) *
            </label>
            <input
              type="number"
              min="1"
              max="365"
              value={formData.duration}
              onChange={(e) => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value) || 1 }))}
              className="w-full px-3 py-2 bg-bg border border-surface rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            {errors.duration && (
              <p className="text-danger text-sm mt-1">{errors.duration}</p>
            )}
          </div>

          {/* Resolution Source */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Resolution Source
            </label>
            <div className="flex items-center gap-2">
              <input
                type="url"
                value={formData.resolution_source}
                onChange={(e) => setFormData(prev => ({ ...prev, resolution_source: e.target.value }))}
                placeholder="https://example.com/data-source"
                className="flex-1 px-3 py-2 bg-bg border border-surface rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <ExternalLink className="w-4 h-4 text-text-secondary" />
            </div>
            <p className="text-text-secondary text-xs mt-1">
              Optional: URL to the data source that will be used to resolve this market
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-primary hover:bg-base text-white py-3 px-4 rounded-md font-medium transition-all duration-150 hover:shadow-glow"
            >
              Create Market
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-surface hover:bg-bg text-text-secondary hover:text-text-primary rounded-md font-medium transition-colors duration-150"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}