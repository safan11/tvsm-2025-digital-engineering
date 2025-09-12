import React from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';



const FormikValidation = () => {

    const initialValues = {
        name: '',
        price: '',
        category: ''
    };


    const validationSchema = Yup.object({
        name: Yup.string().required("name is required"),
                         
        price: Yup.number()
            .required("Price is required")
            .min(1, "Price must be at least 1"),
        category: Yup.string().required("Category is required"),
    });


    const onSubmit = (values) => {
        console.log('Product Data:', values);
    };


    return (
        <div className="container mt-4">
            <h2>Product Form</h2>
            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={onSubmit}
            >
                <Form>
                    {/* Product Name */}
                    <div className="mb-3">
                        <label>Product Name</label>
                        <Field name="name" className="form-control" />
                        <ErrorMessage name="name" component="div" className="text-danger" />
                    </div>

                    {/* Product Price */}
                    <div className="mb-3">
                        <label>Price</label>
                        <Field name="price" type="number" className="form-control" />
                        <ErrorMessage name="price" component="div" className="text-danger" />
                    </div>

                    {/* Product Category */}
                    <div className="mb-3">
                        <label>Category</label>
                        <Field name="category" className="form-control" />
                        <ErrorMessage name="category" component="div" className="text-danger" />
                    </div>

                    <button type="submit" className="btn btn-primary">Submit</button>
                </Form>
            </Formik>
        </div>

    )
}

export default FormikValidation