'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { getProperties, getUnits, getErrorMessage } from '@/lib/api';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import PropertyForm from '@/components/forms/property/PropertyForm';
import UnitForm from '@/components/forms/unit/UnitForm';

export default function PropertiesListPage() {
    const [properties, setProperties] = useState<any[]>([]);
    const [selectedProperty, setSelectedProperty] = useState<any>(null);
    const [units, setUnits] = useState<any[]>([]);

    // Form Modal States
    const [showPropertyForm, setShowPropertyForm] = useState(false);
    const [propertyFormMode, setPropertyFormMode] = useState<'create' | 'edit'>('create');
    const [editingProperty, setEditingProperty] = useState<any>(null);

    const [showUnitForm, setShowUnitForm] = useState(false);
    const [unitFormMode, setUnitFormMode] = useState<'create' | 'edit'>('create');
    const [editingUnit, setEditingUnit] = useState<any>(null);

    useEffect(() => {
        fetchProperties();
    }, []);

    const fetchProperties = async () => {
        try {
            const { data: responseData } = await getProperties();
            const properties = Array.isArray(responseData.data) ? responseData.data : [];
            setProperties(properties);
        } catch (err) {
            console.error('Failed to load properties:', err);
            const message = getErrorMessage(err);
            toast.error('Failed to load properties', {
                description: message
            });
        }
    };

    const fetchUnits = async (id: number) => {
        try {
            const { data: responseData } = await getUnits(id);
            const units = Array.isArray(responseData.data) ? responseData.data : [];
            setUnits(units);
        } catch (err) {
            console.error('Failed to load units:', err);
            const message = getErrorMessage(err);
            toast.error('Failed to load units', {
                description: message
            });
        }
    };

    const handleDeleteProperty = async (id: number) => {
        // Property deletion not supported by backend
        toast.error('Feature Not Available', {
            description: 'Property deletion is not currently supported. Please contact support if you need to remove a property.'
        });
    };

    const handleDeleteUnit = async (propertyId: number, unitId: number) => {
        // Unit deletion not supported by backend
        toast.error('Feature Not Available', {
            description: 'Unit deletion is not currently supported. Please contact support if you need to remove a unit.'
        });
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-black text-slate-800 tracking-tight">Properties</h2>
                    <p className="text-sm text-slate-500 mt-1.5 font-medium">Manage your real estate properties and unit configurations</p>
                </div>
                <Button
                    onClick={() => {
                        setPropertyFormMode('create');
                        setEditingProperty(null);
                        setShowPropertyForm(true);
                    }}
                    variant="primary"
                    size="lg"
                    leftIcon={<span>🏠</span>}
                >
                    Add Property
                </Button>
            </div>

            {showPropertyForm && (
                <div className="mb-10">
                    <PropertyForm
                        mode={propertyFormMode}
                        initialData={editingProperty}
                        onSuccess={() => {
                            setShowPropertyForm(false);
                            fetchProperties();
                        }}
                        onCancel={() => setShowPropertyForm(false)}
                    />
                </div>
            )}

            <div className="grid grid-cols-1 gap-6">
                {properties.map(p => (
                    <div key={p.id} className={`p-8 rounded-[2rem] border-2 transition-all ${selectedProperty?.id === p.id ? 'border-success bg-white shadow-2xl' : 'border-surface-border bg-white hover:border-brand/20 shadow-sm'}`}>
                        <div className="flex justify-between items-start cursor-pointer group" onClick={() => {
                            if (selectedProperty?.id === p.id) {
                                setSelectedProperty(null);
                            } else {
                                setSelectedProperty(p);
                                fetchUnits(p.id);
                            }
                        }}>
                            <div className="flex items-center gap-6">
                                <div className="w-20 h-20 rounded-3xl bg-brand/5 text-brand flex items-center justify-center text-4xl shadow-inner border border-brand/10">
                                    {p.property_type === 'commercial' ? '🏢' : '🏠'}
                                </div>
                                <div>
                                    <div className="flex items-center gap-3">
                                        <h3 className="text-2xl font-black text-slate-800 tracking-tight">{p.title}</h3>
                                        {selectedProperty?.id === p.id && (
                                            <div className="flex gap-2 animate-in fade-in slide-in-from-left-2 overflow-hidden">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setEditingProperty(p);
                                                        setPropertyFormMode('edit');
                                                        setShowPropertyForm(true);
                                                    }}
                                                    className="p-1 px-3 text-[10px] font-black bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                                                >
                                                    EDIT
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-sm font-bold text-text-muted flex items-center gap-1 mt-1">
                                        <span className="text-brand">📍</span> {p.location}
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${p.vacancy ? 'bg-success-light text-success' : 'bg-danger-light text-danger'}`}>
                                    {p.vacancy ? 'Units Available' : 'Fully Occupied'}
                                </span>
                                <p className="text-xs font-bold text-slate-400">ID: #{p.id}</p>
                            </div>
                        </div>

                        {selectedProperty?.id === p.id && (
                            <div className="mt-10 pt-10 border-t-2 border-surface-border animate-in slide-in-from-top-4 duration-500">
                                <div className="flex justify-between items-center mb-8">
                                    <h4 className="font-black text-text-muted uppercase tracking-[0.2em] text-[10px]">Unit Inventory for {p.title}</h4>
                                    <Button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setUnitFormMode('create');
                                            setEditingUnit(null);
                                            setShowUnitForm(!showUnitForm);
                                        }}
                                        variant="secondary"
                                        size="sm"
                                    >
                                        {showUnitForm ? '✕ Cancel' : '+ Add Unit'}
                                    </Button>
                                </div>

                                {showUnitForm && (
                                    <div className="mb-10 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                        <UnitForm
                                            mode={unitFormMode}
                                            propertyId={p.id}
                                            initialData={editingUnit}
                                            onSuccess={() => {
                                                setShowUnitForm(false);
                                                fetchUnits(p.id);
                                            }}
                                            onCancel={() => setShowUnitForm(false)}
                                        />
                                    </div>
                                )}

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                    {units.map(u => (
                                        <div key={u.id} className="p-6 bg-surface rounded-3xl border border-surface-border hover:border-success transition-all group relative overflow-hidden">
                                            <div className="flex justify-between items-start mb-4">
                                                <h5 className="font-black text-brand text-lg">{u.unit_name}</h5>
                                                <div className={`w-3 h-3 rounded-full ${u.vacancy ? 'bg-success' : 'bg-danger shadow-[0_0_10px_rgba(239,68,68,0.5)]'}`}></div>
                                            </div>
                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{u.unit_type}</p>
                                            <p className="text-xl font-black text-slate-800">KES {u.unit_price.toLocaleString()}</p>

                                            <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                {/* Unsupported Actions
                                                <button ... EDIT ... > ... </button>
                                                <button ... DEL ... > ... </button>
                                                */}
                                            </div>

                                            <div className="absolute bottom-0 right-0 w-16 h-16 bg-success/5 rounded-tl-full transition-all group-hover:scale-150 -mb-8 -mr-8"></div>
                                        </div>
                                    ))}
                                    {units.length === 0 && <p className="col-span-full py-10 text-center text-slate-400 font-bold italic bg-slate-50 rounded-3xl border border-dashed border-slate-200">No units listed in this property yet.</p>}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
