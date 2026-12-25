import {FormInputLabel, Input, Group} from './form-input.styles.jsx';

const FormInput = ({ label, ...otherProps }) => {
    return (
        <Group>
            <Input {...otherProps}/>
            { label && ( // means if label exists render line 8
                <FormInputLabel shrink={otherProps.value.length}>{label}</FormInputLabel>
            )}
        </Group>
    );
}

export default FormInput;

