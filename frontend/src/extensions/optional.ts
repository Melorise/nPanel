type VueComponent = { template?: string } | Record<string, any>;

const EmptyComponent: VueComponent = { template: '<div></div>' };
export async function loadOptionalComponent(_key: string): Promise<VueComponent> {
    return EmptyComponent;
}

export const loadExtensionComponent = loadOptionalComponent;
