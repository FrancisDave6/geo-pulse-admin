import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\FarmerProfileController::index
 * @see app/Http/Controllers/FarmerProfileController.php:14
 * @route '/farmers'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/farmers',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\FarmerProfileController::index
 * @see app/Http/Controllers/FarmerProfileController.php:14
 * @route '/farmers'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\FarmerProfileController::index
 * @see app/Http/Controllers/FarmerProfileController.php:14
 * @route '/farmers'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\FarmerProfileController::index
 * @see app/Http/Controllers/FarmerProfileController.php:14
 * @route '/farmers'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\FarmerProfileController::index
 * @see app/Http/Controllers/FarmerProfileController.php:14
 * @route '/farmers'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\FarmerProfileController::index
 * @see app/Http/Controllers/FarmerProfileController.php:14
 * @route '/farmers'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\FarmerProfileController::index
 * @see app/Http/Controllers/FarmerProfileController.php:14
 * @route '/farmers'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\FarmerProfileController::store
 * @see app/Http/Controllers/FarmerProfileController.php:31
 * @route '/farmers'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/farmers',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\FarmerProfileController::store
 * @see app/Http/Controllers/FarmerProfileController.php:31
 * @route '/farmers'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\FarmerProfileController::store
 * @see app/Http/Controllers/FarmerProfileController.php:31
 * @route '/farmers'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\FarmerProfileController::store
 * @see app/Http/Controllers/FarmerProfileController.php:31
 * @route '/farmers'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\FarmerProfileController::store
 * @see app/Http/Controllers/FarmerProfileController.php:31
 * @route '/farmers'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\FarmerProfileController::update
 * @see app/Http/Controllers/FarmerProfileController.php:38
 * @route '/farmers/{farmer}'
 */
export const update = (args: { farmer: string | number | { id: string | number } } | [farmer: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/farmers/{farmer}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\FarmerProfileController::update
 * @see app/Http/Controllers/FarmerProfileController.php:38
 * @route '/farmers/{farmer}'
 */
update.url = (args: { farmer: string | number | { id: string | number } } | [farmer: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { farmer: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { farmer: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    farmer: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        farmer: typeof args.farmer === 'object'
                ? args.farmer.id
                : args.farmer,
                }

    return update.definition.url
            .replace('{farmer}', parsedArgs.farmer.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\FarmerProfileController::update
 * @see app/Http/Controllers/FarmerProfileController.php:38
 * @route '/farmers/{farmer}'
 */
update.put = (args: { farmer: string | number | { id: string | number } } | [farmer: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\FarmerProfileController::update
 * @see app/Http/Controllers/FarmerProfileController.php:38
 * @route '/farmers/{farmer}'
 */
update.patch = (args: { farmer: string | number | { id: string | number } } | [farmer: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\FarmerProfileController::update
 * @see app/Http/Controllers/FarmerProfileController.php:38
 * @route '/farmers/{farmer}'
 */
    const updateForm = (args: { farmer: string | number | { id: string | number } } | [farmer: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\FarmerProfileController::update
 * @see app/Http/Controllers/FarmerProfileController.php:38
 * @route '/farmers/{farmer}'
 */
        updateForm.put = (args: { farmer: string | number | { id: string | number } } | [farmer: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\FarmerProfileController::update
 * @see app/Http/Controllers/FarmerProfileController.php:38
 * @route '/farmers/{farmer}'
 */
        updateForm.patch = (args: { farmer: string | number | { id: string | number } } | [farmer: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\FarmerProfileController::destroy
 * @see app/Http/Controllers/FarmerProfileController.php:45
 * @route '/farmers/{farmer}'
 */
export const destroy = (args: { farmer: string | number | { id: string | number } } | [farmer: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/farmers/{farmer}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\FarmerProfileController::destroy
 * @see app/Http/Controllers/FarmerProfileController.php:45
 * @route '/farmers/{farmer}'
 */
destroy.url = (args: { farmer: string | number | { id: string | number } } | [farmer: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { farmer: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { farmer: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    farmer: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        farmer: typeof args.farmer === 'object'
                ? args.farmer.id
                : args.farmer,
                }

    return destroy.definition.url
            .replace('{farmer}', parsedArgs.farmer.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\FarmerProfileController::destroy
 * @see app/Http/Controllers/FarmerProfileController.php:45
 * @route '/farmers/{farmer}'
 */
destroy.delete = (args: { farmer: string | number | { id: string | number } } | [farmer: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\FarmerProfileController::destroy
 * @see app/Http/Controllers/FarmerProfileController.php:45
 * @route '/farmers/{farmer}'
 */
    const destroyForm = (args: { farmer: string | number | { id: string | number } } | [farmer: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\FarmerProfileController::destroy
 * @see app/Http/Controllers/FarmerProfileController.php:45
 * @route '/farmers/{farmer}'
 */
        destroyForm.delete = (args: { farmer: string | number | { id: string | number } } | [farmer: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const farmers = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default farmers