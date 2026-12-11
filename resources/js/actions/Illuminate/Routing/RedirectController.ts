import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/farmlands'
 */
const RedirectController57887f965f00a764012aa714d5879861 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: RedirectController57887f965f00a764012aa714d5879861.url(options),
    method: 'get',
})

RedirectController57887f965f00a764012aa714d5879861.definition = {
    methods: ["get","head","post","put","patch","delete","options"],
    url: '/farmlands',
} satisfies RouteDefinition<["get","head","post","put","patch","delete","options"]>

/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/farmlands'
 */
RedirectController57887f965f00a764012aa714d5879861.url = (options?: RouteQueryOptions) => {
    return RedirectController57887f965f00a764012aa714d5879861.definition.url + queryParams(options)
}

/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/farmlands'
 */
RedirectController57887f965f00a764012aa714d5879861.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: RedirectController57887f965f00a764012aa714d5879861.url(options),
    method: 'get',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/farmlands'
 */
RedirectController57887f965f00a764012aa714d5879861.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: RedirectController57887f965f00a764012aa714d5879861.url(options),
    method: 'head',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/farmlands'
 */
RedirectController57887f965f00a764012aa714d5879861.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: RedirectController57887f965f00a764012aa714d5879861.url(options),
    method: 'post',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/farmlands'
 */
RedirectController57887f965f00a764012aa714d5879861.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: RedirectController57887f965f00a764012aa714d5879861.url(options),
    method: 'put',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/farmlands'
 */
RedirectController57887f965f00a764012aa714d5879861.patch = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: RedirectController57887f965f00a764012aa714d5879861.url(options),
    method: 'patch',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/farmlands'
 */
RedirectController57887f965f00a764012aa714d5879861.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: RedirectController57887f965f00a764012aa714d5879861.url(options),
    method: 'delete',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/farmlands'
 */
RedirectController57887f965f00a764012aa714d5879861.options = (options?: RouteQueryOptions): RouteDefinition<'options'> => ({
    url: RedirectController57887f965f00a764012aa714d5879861.url(options),
    method: 'options',
})

    /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/farmlands'
 */
    const RedirectController57887f965f00a764012aa714d5879861Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: RedirectController57887f965f00a764012aa714d5879861.url(options),
        method: 'get',
    })

            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/farmlands'
 */
        RedirectController57887f965f00a764012aa714d5879861Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: RedirectController57887f965f00a764012aa714d5879861.url(options),
            method: 'get',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/farmlands'
 */
        RedirectController57887f965f00a764012aa714d5879861Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: RedirectController57887f965f00a764012aa714d5879861.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/farmlands'
 */
        RedirectController57887f965f00a764012aa714d5879861Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: RedirectController57887f965f00a764012aa714d5879861.url(options),
            method: 'post',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/farmlands'
 */
        RedirectController57887f965f00a764012aa714d5879861Form.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: RedirectController57887f965f00a764012aa714d5879861.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/farmlands'
 */
        RedirectController57887f965f00a764012aa714d5879861Form.patch = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: RedirectController57887f965f00a764012aa714d5879861.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/farmlands'
 */
        RedirectController57887f965f00a764012aa714d5879861Form.delete = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: RedirectController57887f965f00a764012aa714d5879861.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/farmlands'
 */
        RedirectController57887f965f00a764012aa714d5879861Form.options = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: RedirectController57887f965f00a764012aa714d5879861.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'OPTIONS',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    RedirectController57887f965f00a764012aa714d5879861.form = RedirectController57887f965f00a764012aa714d5879861Form
    /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/health-monitor'
 */
const RedirectController7340391cf523efa746bcb438f59b3e66 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: RedirectController7340391cf523efa746bcb438f59b3e66.url(options),
    method: 'get',
})

RedirectController7340391cf523efa746bcb438f59b3e66.definition = {
    methods: ["get","head","post","put","patch","delete","options"],
    url: '/health-monitor',
} satisfies RouteDefinition<["get","head","post","put","patch","delete","options"]>

/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/health-monitor'
 */
RedirectController7340391cf523efa746bcb438f59b3e66.url = (options?: RouteQueryOptions) => {
    return RedirectController7340391cf523efa746bcb438f59b3e66.definition.url + queryParams(options)
}

/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/health-monitor'
 */
RedirectController7340391cf523efa746bcb438f59b3e66.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: RedirectController7340391cf523efa746bcb438f59b3e66.url(options),
    method: 'get',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/health-monitor'
 */
RedirectController7340391cf523efa746bcb438f59b3e66.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: RedirectController7340391cf523efa746bcb438f59b3e66.url(options),
    method: 'head',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/health-monitor'
 */
RedirectController7340391cf523efa746bcb438f59b3e66.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: RedirectController7340391cf523efa746bcb438f59b3e66.url(options),
    method: 'post',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/health-monitor'
 */
RedirectController7340391cf523efa746bcb438f59b3e66.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: RedirectController7340391cf523efa746bcb438f59b3e66.url(options),
    method: 'put',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/health-monitor'
 */
RedirectController7340391cf523efa746bcb438f59b3e66.patch = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: RedirectController7340391cf523efa746bcb438f59b3e66.url(options),
    method: 'patch',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/health-monitor'
 */
RedirectController7340391cf523efa746bcb438f59b3e66.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: RedirectController7340391cf523efa746bcb438f59b3e66.url(options),
    method: 'delete',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/health-monitor'
 */
RedirectController7340391cf523efa746bcb438f59b3e66.options = (options?: RouteQueryOptions): RouteDefinition<'options'> => ({
    url: RedirectController7340391cf523efa746bcb438f59b3e66.url(options),
    method: 'options',
})

    /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/health-monitor'
 */
    const RedirectController7340391cf523efa746bcb438f59b3e66Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: RedirectController7340391cf523efa746bcb438f59b3e66.url(options),
        method: 'get',
    })

            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/health-monitor'
 */
        RedirectController7340391cf523efa746bcb438f59b3e66Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: RedirectController7340391cf523efa746bcb438f59b3e66.url(options),
            method: 'get',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/health-monitor'
 */
        RedirectController7340391cf523efa746bcb438f59b3e66Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: RedirectController7340391cf523efa746bcb438f59b3e66.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/health-monitor'
 */
        RedirectController7340391cf523efa746bcb438f59b3e66Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: RedirectController7340391cf523efa746bcb438f59b3e66.url(options),
            method: 'post',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/health-monitor'
 */
        RedirectController7340391cf523efa746bcb438f59b3e66Form.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: RedirectController7340391cf523efa746bcb438f59b3e66.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/health-monitor'
 */
        RedirectController7340391cf523efa746bcb438f59b3e66Form.patch = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: RedirectController7340391cf523efa746bcb438f59b3e66.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/health-monitor'
 */
        RedirectController7340391cf523efa746bcb438f59b3e66Form.delete = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: RedirectController7340391cf523efa746bcb438f59b3e66.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/health-monitor'
 */
        RedirectController7340391cf523efa746bcb438f59b3e66Form.options = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: RedirectController7340391cf523efa746bcb438f59b3e66.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'OPTIONS',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    RedirectController7340391cf523efa746bcb438f59b3e66.form = RedirectController7340391cf523efa746bcb438f59b3e66Form
    /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/historical-data'
 */
const RedirectController1baaf2a8df287f7bdebf9108fbac00e8 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: RedirectController1baaf2a8df287f7bdebf9108fbac00e8.url(options),
    method: 'get',
})

RedirectController1baaf2a8df287f7bdebf9108fbac00e8.definition = {
    methods: ["get","head","post","put","patch","delete","options"],
    url: '/historical-data',
} satisfies RouteDefinition<["get","head","post","put","patch","delete","options"]>

/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/historical-data'
 */
RedirectController1baaf2a8df287f7bdebf9108fbac00e8.url = (options?: RouteQueryOptions) => {
    return RedirectController1baaf2a8df287f7bdebf9108fbac00e8.definition.url + queryParams(options)
}

/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/historical-data'
 */
RedirectController1baaf2a8df287f7bdebf9108fbac00e8.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: RedirectController1baaf2a8df287f7bdebf9108fbac00e8.url(options),
    method: 'get',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/historical-data'
 */
RedirectController1baaf2a8df287f7bdebf9108fbac00e8.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: RedirectController1baaf2a8df287f7bdebf9108fbac00e8.url(options),
    method: 'head',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/historical-data'
 */
RedirectController1baaf2a8df287f7bdebf9108fbac00e8.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: RedirectController1baaf2a8df287f7bdebf9108fbac00e8.url(options),
    method: 'post',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/historical-data'
 */
RedirectController1baaf2a8df287f7bdebf9108fbac00e8.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: RedirectController1baaf2a8df287f7bdebf9108fbac00e8.url(options),
    method: 'put',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/historical-data'
 */
RedirectController1baaf2a8df287f7bdebf9108fbac00e8.patch = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: RedirectController1baaf2a8df287f7bdebf9108fbac00e8.url(options),
    method: 'patch',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/historical-data'
 */
RedirectController1baaf2a8df287f7bdebf9108fbac00e8.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: RedirectController1baaf2a8df287f7bdebf9108fbac00e8.url(options),
    method: 'delete',
})
/**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/historical-data'
 */
RedirectController1baaf2a8df287f7bdebf9108fbac00e8.options = (options?: RouteQueryOptions): RouteDefinition<'options'> => ({
    url: RedirectController1baaf2a8df287f7bdebf9108fbac00e8.url(options),
    method: 'options',
})

    /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/historical-data'
 */
    const RedirectController1baaf2a8df287f7bdebf9108fbac00e8Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: RedirectController1baaf2a8df287f7bdebf9108fbac00e8.url(options),
        method: 'get',
    })

            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/historical-data'
 */
        RedirectController1baaf2a8df287f7bdebf9108fbac00e8Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: RedirectController1baaf2a8df287f7bdebf9108fbac00e8.url(options),
            method: 'get',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/historical-data'
 */
        RedirectController1baaf2a8df287f7bdebf9108fbac00e8Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: RedirectController1baaf2a8df287f7bdebf9108fbac00e8.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/historical-data'
 */
        RedirectController1baaf2a8df287f7bdebf9108fbac00e8Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: RedirectController1baaf2a8df287f7bdebf9108fbac00e8.url(options),
            method: 'post',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/historical-data'
 */
        RedirectController1baaf2a8df287f7bdebf9108fbac00e8Form.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: RedirectController1baaf2a8df287f7bdebf9108fbac00e8.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/historical-data'
 */
        RedirectController1baaf2a8df287f7bdebf9108fbac00e8Form.patch = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: RedirectController1baaf2a8df287f7bdebf9108fbac00e8.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/historical-data'
 */
        RedirectController1baaf2a8df287f7bdebf9108fbac00e8Form.delete = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: RedirectController1baaf2a8df287f7bdebf9108fbac00e8.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \Illuminate\Routing\RedirectController::__invoke
 * @see vendor/laravel/framework/src/Illuminate/Routing/RedirectController.php:19
 * @route '/historical-data'
 */
        RedirectController1baaf2a8df287f7bdebf9108fbac00e8Form.options = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: RedirectController1baaf2a8df287f7bdebf9108fbac00e8.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'OPTIONS',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    RedirectController1baaf2a8df287f7bdebf9108fbac00e8.form = RedirectController1baaf2a8df287f7bdebf9108fbac00e8Form

/**
* Multiple routes resolve to \Illuminate\Routing\RedirectController::RedirectController, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `RedirectController['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
const RedirectController = {
    '/farmlands': RedirectController57887f965f00a764012aa714d5879861,
    '/health-monitor': RedirectController7340391cf523efa746bcb438f59b3e66,
    '/historical-data': RedirectController1baaf2a8df287f7bdebf9108fbac00e8,
}

export default RedirectController